import type {
  Crop,
  ImageFormat,
  LoadedImage,
  ProcessedResult,
  WatermarkPosition,
} from '@/types';

let _idCounter = 0;
export const uid = () => `${Date.now().toString(36)}-${(_idCounter++).toString(36)}`;

export const MIME_BY_FORMAT: Record<ImageFormat, string> = {
  png: 'image/png',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
};

export const EXT_BY_FORMAT: Record<ImageFormat, string> = {
  png: 'png',
  jpeg: 'jpg',
  webp: 'webp',
};

/**
 * The name shown to visitors for a format. We always say "JPG" (never "JPEG")
 * so the label matches the .jpg file they download.
 */
export function formatLabel(format: string): string {
  return format === 'jpeg' ? 'JPG' : format.toUpperCase();
}

/** Human readable byte sizes. */
export function formatBytes(bytes: number, decimals = 1): string {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
}

/** Strip extension from a filename. */
export function baseName(name: string): string {
  return name.replace(/\.[^./\\]+$/, '');
}

/** Load an <img> element from a source URL or blob. */
export function loadImageElement(src: string | Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const url = typeof src === 'string' ? src : URL.createObjectURL(src);
    img.onload = () => {
      if (typeof src !== 'string') URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => reject(e);
    img.src = url;
  });
}

/** Build a LoadedImage record (with dimensions) from a File. */
export async function fileToLoadedImage(file: File): Promise<LoadedImage> {
  const url = URL.createObjectURL(file);
  const img = await loadImageElement(url);
  return {
    id: uid(),
    file,
    name: file.name,
    url,
    width: img.naturalWidth,
    height: img.naturalHeight,
    size: file.size,
    type: file.type,
  };
}

/** Create a canvas pre-filled by a draw callback. */
export function makeCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

export function get2d(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D context');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return ctx;
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: ImageFormat,
  quality = 0.92,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('toBlob failed'))),
      MIME_BY_FORMAT[format],
      quality,
    );
  });
}

export async function blobToResult(
  blob: Blob,
  width: number,
  height: number,
  format: ImageFormat,
  name: string,
): Promise<ProcessedResult> {
  return {
    blob,
    url: URL.createObjectURL(blob),
    width,
    height,
    size: blob.size,
    format,
    name: `${baseName(name)}.${EXT_BY_FORMAT[format]}`,
  };
}

/* ----------------------------------------------------------------------------
 * Resize & Crop
 * ------------------------------------------------------------------------- */

export interface ResizeOptions {
  width?: number;
  height?: number;
  maintainAspect?: boolean;
  format?: ImageFormat;
  quality?: number;
  background?: string; // fill for non-alpha formats
}

export async function resizeImage(
  src: string | Blob,
  opts: ResizeOptions,
): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  let targetW = opts.width ?? img.naturalWidth;
  let targetH = opts.height ?? img.naturalHeight;

  if (opts.maintainAspect) {
    const ratio = img.naturalWidth / img.naturalHeight;
    if (opts.width && !opts.height) targetH = Math.round(opts.width / ratio);
    else if (opts.height && !opts.width) targetW = Math.round(opts.height * ratio);
    else targetH = Math.round(targetW / ratio);
  }

  const canvas = makeCanvas(targetW, targetH);
  const ctx = get2d(canvas);
  const format = opts.format ?? 'png';
  // JPG has no transparency: without a fill, see-through areas would turn black.
  if (format === 'jpeg') {
    ctx.fillStyle = opts.background ?? '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await canvasToBlob(canvas, format, opts.quality ?? 0.92);
  return blobToResult(blob, canvas.width, canvas.height, format, 'resized.png');
}

export async function cropImage(
  src: string | Blob,
  crop: Crop,
  format: ImageFormat = 'png',
  quality = 0.92,
  /** Scale the cropped area to exactly this size (e.g. 1280×720 for a thumbnail). */
  out?: { width: number; height: number },
): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  const canvas = makeCanvas(out?.width ?? crop.width, out?.height ?? crop.height);
  const ctx = get2d(canvas);
  if (format === 'jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(
    img,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    canvas.width,
    canvas.height,
  );
  const blob = await canvasToBlob(canvas, format, quality);
  return blobToResult(blob, canvas.width, canvas.height, format, 'cropped.png');
}

/* ----------------------------------------------------------------------------
 * Compress & Convert
 * ------------------------------------------------------------------------- */

export async function compressImage(
  src: string | Blob,
  quality: number,
  format: ImageFormat = 'jpeg',
  maxWidth?: number,
): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  let { naturalWidth: w, naturalHeight: h } = img;
  if (maxWidth && w > maxWidth) {
    h = Math.round((h * maxWidth) / w);
    w = maxWidth;
  }
  const canvas = makeCanvas(w, h);
  const ctx = get2d(canvas);
  if (format === 'jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);
  const blob = await canvasToBlob(canvas, format, quality);
  return blobToResult(blob, w, h, format, 'compressed.png');
}

/**
 * Compress to fit under a target byte size (e.g. "compress image to 50KB").
 * Binary-searches the encoder quality; if even the lowest acceptable quality
 * is too big, scales the image down step by step and tries again.
 * PNG is lossless, so for PNG only the scaling step applies.
 */
export async function compressToTarget(
  src: string | Blob,
  targetBytes: number,
  format: ImageFormat = 'jpeg',
  maxWidth?: number,
): Promise<ProcessedResult & { hitTarget: boolean }> {
  const img = await loadImageElement(src);
  let w = img.naturalWidth;
  let h = img.naturalHeight;
  if (maxWidth && w > maxWidth) {
    h = Math.round((h * maxWidth) / w);
    w = maxWidth;
  }

  const encode = async (cw: number, ch: number, q: number) => {
    const canvas = makeCanvas(cw, ch);
    const ctx = get2d(canvas);
    if (format === 'jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, cw, ch);
    }
    ctx.drawImage(img, 0, 0, cw, ch);
    return canvasToBlob(canvas, format, q);
  };

  let best: { blob: Blob; w: number; h: number } | null = null;
  let smallest: { blob: Blob; w: number; h: number } | null = null;

  for (let pass = 0; pass < 12 && w >= 16 && h >= 16; pass++) {
    if (format === 'png') {
      const blob = await encode(w, h, 1);
      if (!smallest || blob.size < smallest.blob.size) smallest = { blob, w, h };
      if (blob.size <= targetBytes) {
        best = { blob, w, h };
        break;
      }
    } else {
      let lo = 0.1;
      let hi = 0.95;
      for (let i = 0; i < 7; i++) {
        const q = (lo + hi) / 2;
        const blob = await encode(w, h, q);
        if (!smallest || blob.size < smallest.blob.size) smallest = { blob, w, h };
        if (blob.size <= targetBytes) {
          if (!best || blob.size > best.blob.size) best = { blob, w, h };
          lo = q;
        } else {
          hi = q;
        }
      }
      if (best) break;
    }
    w = Math.round(w * 0.8);
    h = Math.round(h * 0.8);
  }

  const pick = best ?? smallest!;
  const res = await blobToResult(pick.blob, pick.w, pick.h, format, 'compressed.png');
  return { ...res, hitTarget: Boolean(best) };
}

export async function convertImage(
  src: string | Blob,
  format: ImageFormat,
  name: string,
  quality = 0.95,
  background = '#ffffff',
): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
  const ctx = get2d(canvas);
  // JPEG has no alpha — flatten onto a background.
  if (format === 'jpeg') {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, 0, 0);
  const blob = await canvasToBlob(canvas, format, quality);
  return blobToResult(blob, canvas.width, canvas.height, format, name);
}

/* ----------------------------------------------------------------------------
 * Upscale (stepped bicubic) + sharpen
 * ------------------------------------------------------------------------- */

/**
 * Build a one-off SVG sharpen (unsharp) filter in the DOM and return a CSS
 * `url(#id)` reference plus a cleanup function. Runs on the GPU via the canvas
 * `filter` property — fast even on very large (e.g. 10000px) canvases, unlike a
 * per-pixel JS convolution.
 *
 * `amount` 0..1 scales a 3×3 sharpen kernel whose weights always sum to 1, so
 * brightness is preserved while edge contrast increases.
 */
function createSharpenFilter(amount: number): { ref: string; cleanup: () => void } {
  const id = `ai-sharpen-${Math.random().toString(36).slice(2)}`;
  const c = (1 + 4 * amount).toFixed(3);
  const s = (-amount).toFixed(3);
  const kernel = `0 ${s} 0  ${s} ${c} ${s}  0 ${s} 0`;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML =
    `<filter id="${id}" color-interpolation-filters="sRGB">` +
    `<feConvolveMatrix order="3" preserveAlpha="true" kernelMatrix="${kernel}"/>` +
    `</filter>`;
  document.body.appendChild(svg);
  return { ref: `url(#${id})`, cleanup: () => svg.remove() };
}

export async function upscaleImage(
  src: string | Blob,
  scale: 2 | 4,
  /** 0..1 — drives sharpening + clarity (contrast/saturation). */
  sharpness: number,
  format: ImageFormat = 'png',
): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  let curW = img.naturalWidth;
  let curH = img.naturalHeight;
  let canvas = makeCanvas(curW, curH);
  get2d(canvas).drawImage(img, 0, 0);

  const targetW = curW * scale;
  const targetH = curH * scale;

  // Enhancement applied on the final upscale step (one GPU pass, no extra canvas):
  //  - SVG convolution sharpen (visible crispness)
  //  - contrast + saturation "clarity" so the slider has an obvious effect.
  const sharp = sharpness > 0 ? createSharpenFilter(sharpness * 0.9) : null;
  const contrast = (1 + sharpness * 0.2).toFixed(3);
  const saturate = (1 + sharpness * 0.18).toFixed(3);

  try {
    // Step up ×2 at a time for smoother interpolation.
    while (curW < targetW) {
      const nextW = Math.min(curW * 2, targetW);
      const nextH = Math.min(curH * 2, targetH);
      const next = makeCanvas(nextW, nextH);
      const nctx = get2d(next);
      const isLast = nextW >= targetW;
      if (isLast && sharp) {
        nctx.filter = `${sharp.ref} contrast(${contrast}) saturate(${saturate})`;
      }
      nctx.drawImage(canvas, 0, 0, nextW, nextH);
      nctx.filter = 'none';
      canvas = next;
      curW = nextW;
      curH = nextH;
    }
  } finally {
    sharp?.cleanup();
  }

  const blob = await canvasToBlob(canvas, format, 0.95);
  return blobToResult(blob, canvas.width, canvas.height, format, 'upscaled.png');
}

/* ----------------------------------------------------------------------------
 * Background editor — composite a cutout over a new background
 * ------------------------------------------------------------------------- */

export type BackgroundFill =
  | { kind: 'color'; color: string }
  | { kind: 'gradient'; from: string; to: string; angle: number }
  | { kind: 'image'; src: string | Blob }
  | { kind: 'blur'; src: string | Blob; radius: number };

export async function applyBackground(
  foreground: string | Blob,
  fill: BackgroundFill,
  format: ImageFormat = 'png',
): Promise<ProcessedResult> {
  const fg = await loadImageElement(foreground);
  const w = fg.naturalWidth;
  const h = fg.naturalHeight;
  const canvas = makeCanvas(w, h);
  const ctx = get2d(canvas);

  if (fill.kind === 'color') {
    ctx.fillStyle = fill.color;
    ctx.fillRect(0, 0, w, h);
  } else if (fill.kind === 'gradient') {
    const rad = (fill.angle * Math.PI) / 180;
    const x = Math.cos(rad);
    const y = Math.sin(rad);
    const grad = ctx.createLinearGradient(
      w / 2 - (x * w) / 2,
      h / 2 - (y * h) / 2,
      w / 2 + (x * w) / 2,
      h / 2 + (y * h) / 2,
    );
    grad.addColorStop(0, fill.from);
    grad.addColorStop(1, fill.to);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  } else if (fill.kind === 'image') {
    const bg = await loadImageElement(fill.src);
    drawCover(ctx, bg, w, h);
  } else if (fill.kind === 'blur') {
    const bg = await loadImageElement(fill.src);
    ctx.filter = `blur(${fill.radius}px)`;
    drawCover(ctx, bg, w, h);
    ctx.filter = 'none';
  }

  ctx.drawImage(fg, 0, 0, w, h);
  const blob = await canvasToBlob(canvas, format, 0.95);
  return blobToResult(blob, w, h, format, 'background.png');
}

/** Draw an image with object-fit: cover semantics. */
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
) {
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = w / h;
  let dw = w;
  let dh = h;
  if (ir > cr) {
    dh = h;
    dw = h * ir;
  } else {
    dw = w;
    dh = w / ir;
  }
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

/* ----------------------------------------------------------------------------
 * Watermark
 * ------------------------------------------------------------------------- */

export interface TextWatermarkOptions {
  text: string;
  position: WatermarkPosition;
  opacity: number; // 0..1
  fontSize: number; // px relative to 1000px width baseline
  color: string;
  padding: number;
}

const POSITION_FACTORS: Record<WatermarkPosition, [number, number]> = {
  'top-left': [0, 0],
  'top-center': [0.5, 0],
  'top-right': [1, 0],
  'center-left': [0, 0.5],
  center: [0.5, 0.5],
  'center-right': [1, 0.5],
  'bottom-left': [0, 1],
  'bottom-center': [0.5, 1],
  'bottom-right': [1, 1],
};

export async function addTextWatermark(
  src: string | Blob,
  opts: TextWatermarkOptions,
  format: ImageFormat = 'png',
): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const canvas = makeCanvas(w, h);
  const ctx = get2d(canvas);
  ctx.drawImage(img, 0, 0);

  const scale = w / 1000;
  const fontPx = opts.fontSize * scale;
  const pad = opts.padding * scale;
  ctx.font = `700 ${fontPx}px Inter, sans-serif`;
  ctx.fillStyle = opts.color;
  ctx.globalAlpha = opts.opacity;
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = fontPx * 0.15;

  const metrics = ctx.measureText(opts.text);
  const [fx, fy] = POSITION_FACTORS[opts.position];
  ctx.textAlign = fx === 0 ? 'left' : fx === 1 ? 'right' : 'center';
  ctx.textBaseline = fy === 0 ? 'top' : fy === 1 ? 'bottom' : 'middle';

  const x = pad + fx * (w - 2 * pad);
  const y = pad + fy * (h - 2 * pad);
  ctx.fillText(opts.text, x, y);
  ctx.globalAlpha = 1;
  void metrics;

  const blob = await canvasToBlob(canvas, format, 0.95);
  return blobToResult(blob, w, h, format, 'watermarked.png');
}

export interface LogoWatermarkOptions {
  logoSrc: string | Blob;
  position: WatermarkPosition;
  opacity: number;
  scale: number; // fraction of width (0..1)
  padding: number;
}

export async function addLogoWatermark(
  src: string | Blob,
  opts: LogoWatermarkOptions,
  format: ImageFormat = 'png',
): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  const logo = await loadImageElement(opts.logoSrc);
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const canvas = makeCanvas(w, h);
  const ctx = get2d(canvas);
  ctx.drawImage(img, 0, 0);

  const logoW = w * opts.scale;
  const logoH = (logo.naturalHeight / logo.naturalWidth) * logoW;
  const pad = opts.padding * (w / 1000);
  const [fx, fy] = POSITION_FACTORS[opts.position];
  const x = pad + fx * (w - 2 * pad - logoW);
  const y = pad + fy * (h - 2 * pad - logoH);

  ctx.globalAlpha = opts.opacity;
  ctx.drawImage(logo, x, y, logoW, logoH);
  ctx.globalAlpha = 1;

  const blob = await canvasToBlob(canvas, format, 0.95);
  return blobToResult(blob, w, h, format, 'watermarked.png');
}
