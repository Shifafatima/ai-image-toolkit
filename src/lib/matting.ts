/**
 * Cutout edge refinement — the matting stage the segmentation model omits.
 *
 * The model (ISNet, see ./bgRemoval.ts) only ever writes its saliency map into the alpha
 * channel; it never touches RGB and never post-processes the mask. Two
 * artefacts follow, and both show up as a soft halo around hair and shoulders:
 *
 * 1. SOFT ALPHA. The model emits a float confidence map at 1024x1024 which is
 *    bilinearly resampled to the source size. Wherever the model is unsure
 *    (hair, shoulder seams, anything low-contrast) you get a 3-6 px band of
 *    partial alpha instead of an edge.
 * 2. COLOUR SPILL. Those partial-alpha pixels keep their ORIGINAL RGB, which is
 *    already a mix of subject and background — worse on JPEGs, where 4:2:0
 *    chroma subsampling smears the background colour a pixel or two into the
 *    subject. A blue studio backdrop therefore leaves a blue rim.
 *
 * We fix both here, on the RGBA result:
 *   erode -> snap the alpha ramp -> un-mix the background colour out of RGB.
 *
 * The background colour is estimated from the SOURCE image (sampled wherever
 * the mask says "background") on a coarse grid, so it tracks gradients and
 * textured backdrops rather than assuming one flat colour. We read RGB from the
 * source rather than from the cutout because canvas stores pixels premultiplied
 * — RGB under a low alpha is already destroyed by the time we could read it.
 */
import { canvasToBlob, get2d, loadImageElement, makeCanvas } from './image';

export interface RefineOptions {
  /**
   * 0..1 — how hard the soft alpha ramp is snapped towards 0 / 255. 0 leaves
   * the model's ramp alone; 1 is nearly binary. The default keeps roughly a
   * pixel of anti-aliasing so edges stay smooth instead of turning jagged.
   */
  hardness?: number;
  /** Pixels to pull the mask inward, past the backdrop's colour bleed. 0..3. */
  shrink?: number;
  /** Un-mix leftover background colour out of semi-transparent edge pixels. */
  despill?: boolean;
}

export const DEFAULT_REFINE: Required<RefineOptions> = {
  // Gentle by default: harder snapping or any shrink deletes fine hair strands.
  hardness: 0.5,
  shrink: 0,
  despill: true,
};

/** Grid cell size (px) for the local background-colour estimate. */
const CELL = 16;
/** Alpha below this counts as "definitely background" when sampling backdrop colour. */
const BG_ALPHA = 12;
/** Cells need at least this many background samples before we trust their mean. */
const MIN_SAMPLES = 4;
/** Lower bound on alpha used as the un-mix divisor, to bound noise amplification. */
const MIN_UNMIX_ALPHA = 0.15;

/**
 * Refine a model cutout into a clean-edged transparent PNG.
 *
 * @param original The untouched source image — supplies true RGB for the un-mix.
 * @param cutout   The model's RGBA output; only its alpha channel is used.
 */
export async function refineCutout(
  original: string | Blob,
  cutout: Blob,
  opts: RefineOptions = {},
): Promise<Blob> {
  const { hardness, shrink, despill } = { ...DEFAULT_REFINE, ...opts };

  const [cutImg, srcImg] = await Promise.all([
    loadImageElement(cutout),
    loadImageElement(original),
  ]);

  const w = cutImg.naturalWidth;
  const h = cutImg.naturalHeight;

  const canvas = makeCanvas(w, h);
  const ctx = get2d(canvas);
  ctx.drawImage(cutImg, 0, 0);
  const cutData = ctx.getImageData(0, 0, w, h);

  // The source may differ in size if it was normalized upstream — match it.
  const srcCanvas = makeCanvas(w, h);
  const srcCtx = get2d(srcCanvas);
  srcCtx.drawImage(srcImg, 0, 0, w, h);
  const srcRgb = srcCtx.getImageData(0, 0, w, h).data;

  // Alpha survives the canvas round trip intact (premultiplication only harms
  // RGB), so the model's mask is safe to read back here.
  const rawAlpha = new Uint8ClampedArray(w * h);
  for (let i = 0; i < rawAlpha.length; i += 1) rawAlpha[i] = cutData.data[4 * i + 3];

  const eroded = shrink > 0 ? erodeAlpha(rawAlpha, w, h, Math.round(shrink)) : rawAlpha;
  const finalAlpha = remapAlpha(eroded, hardness);

  const bg = despill ? estimateBackground(srcRgb, rawAlpha, w, h) : null;

  const out = cutData;
  const sample = new Float32Array(3);
  for (let i = 0; i < w * h; i += 1) {
    const a = finalAlpha[i];
    const o = 4 * i;
    if (a === 0) {
      // Fully cut — zero RGB too, so no stray colour can bleed back when the
      // PNG is later scaled or composited.
      out.data[o] = 0;
      out.data[o + 1] = 0;
      out.data[o + 2] = 0;
      out.data[o + 3] = 0;
      continue;
    }

    let r = srcRgb[o];
    let g = srcRgb[o + 1];
    let b = srcRgb[o + 2];

    // Un-mix only where the model itself saw a blend: C = aF + (1-a)B.
    const mix = rawAlpha[i] / 255;
    if (bg && mix < 0.98) {
      sampleBackground(bg, i % w, (i / w) | 0, sample);
      const d = Math.max(MIN_UNMIX_ALPHA, mix);
      r = clamp255((r - (1 - mix) * sample[0]) / d);
      g = clamp255((g - (1 - mix) * sample[1]) / d);
      b = clamp255((b - (1 - mix) * sample[2]) / d);
    }

    out.data[o] = r;
    out.data[o + 1] = g;
    out.data[o + 2] = b;
    out.data[o + 3] = a;
  }

  ctx.putImageData(out, 0, 0);
  return canvasToBlob(canvas, 'png');
}

function clamp255(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

/**
 * Separable minimum filter — pulls the mask boundary inward by `r` px so the
 * edge lands inside the subject rather than in the backdrop's bleed band.
 */
function erodeAlpha(
  a: Uint8ClampedArray,
  w: number,
  h: number,
  r: number,
): Uint8ClampedArray {
  const tmp = new Uint8ClampedArray(a.length);
  for (let y = 0; y < h; y += 1) {
    const row = y * w;
    for (let x = 0; x < w; x += 1) {
      const x0 = Math.max(0, x - r);
      const x1 = Math.min(w - 1, x + r);
      let m = 255;
      for (let i = x0; i <= x1; i += 1) {
        const v = a[row + i];
        if (v < m) m = v;
      }
      tmp[row + x] = m;
    }
  }
  const out = new Uint8ClampedArray(a.length);
  for (let y = 0; y < h; y += 1) {
    const y0 = Math.max(0, y - r);
    const y1 = Math.min(h - 1, y + r);
    for (let x = 0; x < w; x += 1) {
      let m = 255;
      for (let j = y0; j <= y1; j += 1) {
        const v = tmp[j * w + x];
        if (v < m) m = v;
      }
      out[y * w + x] = m;
    }
  }
  return out;
}

/**
 * Push the alpha ramp towards 0/255 with a smoothstep between `lo` and `hi`.
 * Anything the model was less than ~28% sure about (at the default hardness)
 * becomes fully transparent, which is what kills the visible halo.
 */
function remapAlpha(a: Uint8ClampedArray, hardness: number): Uint8ClampedArray {
  const half = Math.max(0.02, (1 - hardness) * 0.5);
  const lo = 0.5 - half;
  const span = 2 * half;

  const lut = new Uint8ClampedArray(256);
  for (let v = 0; v < 256; v += 1) {
    const t = Math.min(1, Math.max(0, (v / 255 - lo) / span));
    lut[v] = Math.round(255 * t * t * (3 - 2 * t));
  }

  const out = new Uint8ClampedArray(a.length);
  for (let i = 0; i < a.length; i += 1) out[i] = lut[a[i]];
  return out;
}

interface BackgroundGrid {
  mean: Float32Array;
  gw: number;
  gh: number;
}

/**
 * Average the source's RGB over a coarse grid, using only pixels the mask calls
 * background. Cells containing no background (deep inside the subject) are
 * filled from their neighbours so every lookup returns something sane.
 */
function estimateBackground(
  rgb: Uint8ClampedArray,
  alpha: Uint8ClampedArray,
  w: number,
  h: number,
): BackgroundGrid | null {
  const gw = Math.ceil(w / CELL);
  const gh = Math.ceil(h / CELL);
  const cells = gw * gh;
  const sum = new Float64Array(cells * 3);
  const count = new Float64Array(cells);

  for (let y = 0; y < h; y += 1) {
    const gy = (y / CELL) | 0;
    for (let x = 0; x < w; x += 1) {
      const i = y * w + x;
      if (alpha[i] > BG_ALPHA) continue;
      const cell = gy * gw + ((x / CELL) | 0);
      const c = cell * 3;
      const o = 4 * i;
      sum[c] += rgb[o];
      sum[c + 1] += rgb[o + 1];
      sum[c + 2] += rgb[o + 2];
      count[cell] += 1;
    }
  }

  const mean = new Float32Array(cells * 3);
  const filled = new Uint8Array(cells);
  let gr = 0;
  let gg = 0;
  let gb = 0;
  let gc = 0;
  for (let c = 0; c < cells; c += 1) {
    if (count[c] < MIN_SAMPLES) continue;
    mean[c * 3] = sum[c * 3] / count[c];
    mean[c * 3 + 1] = sum[c * 3 + 1] / count[c];
    mean[c * 3 + 2] = sum[c * 3 + 2] / count[c];
    filled[c] = 1;
    gr += sum[c * 3];
    gg += sum[c * 3 + 1];
    gb += sum[c * 3 + 2];
    gc += count[c];
  }

  // No visible background at all (subject fills the frame) — nothing to un-mix.
  if (!gc) return null;
  gr /= gc;
  gg /= gc;
  gb /= gc;

  // Grow known cells outward a few rings. Boundary cells always neighbour real
  // background, so this converges long before the interior matters — those
  // pixels are fully opaque and never get un-mixed anyway.
  for (let pass = 0; pass < 8; pass += 1) {
    let grew = false;
    const next = filled.slice();
    for (let gy = 0; gy < gh; gy += 1) {
      for (let gx = 0; gx < gw; gx += 1) {
        const c = gy * gw + gx;
        if (filled[c]) continue;
        let r = 0;
        let g = 0;
        let b = 0;
        let n = 0;
        for (let dy = -1; dy <= 1; dy += 1) {
          const ny = gy + dy;
          if (ny < 0 || ny >= gh) continue;
          for (let dx = -1; dx <= 1; dx += 1) {
            const nx = gx + dx;
            if (nx < 0 || nx >= gw) continue;
            const nc = ny * gw + nx;
            if (!filled[nc]) continue;
            r += mean[nc * 3];
            g += mean[nc * 3 + 1];
            b += mean[nc * 3 + 2];
            n += 1;
          }
        }
        if (!n) continue;
        mean[c * 3] = r / n;
        mean[c * 3 + 1] = g / n;
        mean[c * 3 + 2] = b / n;
        next[c] = 1;
        grew = true;
      }
    }
    filled.set(next);
    if (!grew) break;
  }

  // Anything still unreached falls back to the global background mean.
  for (let c = 0; c < cells; c += 1) {
    if (filled[c]) continue;
    mean[c * 3] = gr;
    mean[c * 3 + 1] = gg;
    mean[c * 3 + 2] = gb;
  }

  return { mean, gw, gh };
}

/** Bilinearly sample the background grid at a pixel, into `out` (length 3). */
function sampleBackground(
  grid: BackgroundGrid,
  x: number,
  y: number,
  out: Float32Array,
): void {
  const { mean, gw, gh } = grid;
  const fx = x / CELL - 0.5;
  const fy = y / CELL - 0.5;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const tx = fx - x0;
  const ty = fy - y0;
  const cx0 = Math.min(gw - 1, Math.max(0, x0));
  const cx1 = Math.min(gw - 1, Math.max(0, x0 + 1));
  const cy0 = Math.min(gh - 1, Math.max(0, y0));
  const cy1 = Math.min(gh - 1, Math.max(0, y0 + 1));

  for (let c = 0; c < 3; c += 1) {
    const a00 = mean[(cy0 * gw + cx0) * 3 + c];
    const a10 = mean[(cy0 * gw + cx1) * 3 + c];
    const a01 = mean[(cy1 * gw + cx0) * 3 + c];
    const a11 = mean[(cy1 * gw + cx1) * 3 + c];
    out[c] =
      (a00 * (1 - tx) + a10 * tx) * (1 - ty) + (a01 * (1 - tx) + a11 * tx) * ty;
  }
}
