/**
 * Background removal wrapper around @imgly/background-removal.
 *
 * The heavy AI model + WASM runtime (~95 MB) are SELF-HOSTED in `public/imgly/`
 * so the feature works on any network — including offline / firewalled
 * environments where the default `staticimgly.com` CDN is unreachable.
 *
 * If the self-hosted assets are missing (e.g. someone deleted them), we
 * transparently fall back to the public CDN so the app still works.
 *
 * On WebGPU-capable browsers inference runs on the GPU inside a Web Worker
 * (fast AND it never blocks the main thread). See pickDevice().
 */
import type { Config } from '@imgly/background-removal';
import { refineCutout, type RefineOptions } from './matting';

export type BgProgress = (stage: string, pct: number) => void;

/**
 * Mask quality. ISNet is a *salient object detection* model — it decides what
 * the subject is, and heavier variants judge dark / low-contrast regions much
 * better. There is no way to tell it "keep this object"; that's what the
 * refine brush on the result is for.
 *
 * - `fast`     — quint8, ~44 MB. Quantized, weakest masks. Default on CPU.
 * - `balanced` — fp16, ~88 MB. Near-`best` quality. Default on GPU.
 * - `best`     — full fp32, ~176 MB. NOT mirrored in `public/imgly/`, so it
 *                always streams from the CDN and needs a connection.
 */
export type BgQuality = 'fast' | 'balanced' | 'best';

const MODEL_BY_QUALITY: Record<BgQuality, 'isnet' | 'isnet_fp16' | 'isnet_quint8'> = {
  fast: 'isnet_quint8',
  balanced: 'isnet_fp16',
  best: 'isnet',
};

/** Only these variants are mirrored locally — see public/imgly/resources.json. */
const SELF_HOSTED_QUALITIES = new Set<BgQuality>(['fast', 'balanced']);

/** Thrown when the uploaded file can't be decoded by the browser. */
export class UnsupportedImageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UnsupportedImageError';
  }
}

/** Where we serve the mirrored model from (Vite serves `public/` under BASE_URL). */
const LOCAL_PUBLIC_PATH = new URL(
  `${import.meta.env.BASE_URL}imgly/`,
  window.location.origin,
).toString();
const CDN_PUBLIC_PATH =
  'https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/';

/** Formats the @imgly pipeline accepts natively without re-encoding. */
const NATIVE_INPUT_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

/**
 * Decode any browser-supported image (AVIF, GIF, BMP, TIFF, HEIC where the OS
 * supports it, …) into a clean PNG blob so the model never sees a format it
 * can't parse. Throws {@link UnsupportedImageError} if the browser can't decode
 * the file at all.
 */
async function normalizeToPng(input: File | Blob): Promise<Blob> {
  const type = (input as File).type || '';
  if (NATIVE_INPUT_TYPES.has(type)) return input;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(input);
  } catch {
    // Fall back to an <img> decode (covers some formats createImageBitmap skips).
    try {
      bitmap = await decodeViaImageElement(input);
    } catch {
      const label = type ? type.replace('image/', '').toUpperCase() : 'this';
      throw new UnsupportedImageError(
        `${label} images aren't supported. Please upload a PNG, JPG or WEBP file.`,
      );
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new UnsupportedImageError('Could not process this image.');
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close?.();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  );
  if (!blob) throw new UnsupportedImageError('Could not process this image.');
  return blob;
}

function decodeViaImageElement(input: Blob): Promise<ImageBitmap> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(input);
    const img = new Image();
    img.onload = async () => {
      try {
        resolve(await createImageBitmap(img));
      } catch (e) {
        reject(e);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('decode failed'));
    };
    img.src = url;
  });
}

/**
 * Probe whether the self-hosted model manifest is actually present.
 *
 * Production never has it: `public/imgly/` is gitignored, and its model files
 * are over Cloudflare's 25 MiB per-asset limit anyway. Skip the probe there, so
 * every run doesn't cost a round trip and log a 404 before using the CDN.
 */
async function localAssetsAvailable(): Promise<boolean> {
  if (import.meta.env.PROD) return false;
  try {
    const res = await fetch(`${LOCAL_PUBLIC_PATH}resources.json`, {
      method: 'GET',
      cache: 'force-cache',
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Pick the fastest available backend.
 *
 * WebGPU (when present) runs inference on the GPU *inside a Web Worker* — fast
 * AND it never blocks the main thread, so the page can't go "unresponsive".
 * Note: in @imgly, `proxyToWorker` only takes effect on the GPU path, so CPU
 * inference necessarily runs on the main thread — we use the lighter quint8
 * model there to keep it quick, sped up further by multi-threaded WASM when the
 * page is cross-origin isolated.
 */
async function pickDevice(): Promise<'gpu' | 'cpu'> {
  try {
    const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } })
      .gpu;
    if (gpu && typeof gpu.requestAdapter === 'function') {
      const adapter = await gpu.requestAdapter();
      if (adapter) return 'gpu';
    }
  } catch {
    /* fall through to cpu */
  }
  return 'cpu';
}

function baseConfig(
  publicPath: string,
  device: 'gpu' | 'cpu',
  quality: BgQuality,
  onProgress?: BgProgress,
): Config {
  return {
    publicPath,
    device,
    // Worker offload only kicks in on the GPU path (see pickDevice docs).
    proxyToWorker: device === 'gpu',
    model: MODEL_BY_QUALITY[quality],
    output: { format: 'image/png', quality: 0.9 },
    progress: (key, current, total) => {
      if (!onProgress) return;
      const pct = total ? Math.round((current / total) * 100) : 0;
      if (key.startsWith('fetch')) {
        onProgress('Loading AI model…', Math.min(70, 10 + pct * 0.6));
      } else {
        // Stop short of 100 — edge refinement still has to run after this.
        onProgress('Removing background…', 70 + pct * 0.25);
      }
    },
  };
}

/**
 * Remove the background from an image, returning a transparent PNG blob.
 * Normalizes the input first, then tries self-hosted assets, then the CDN, and
 * finally cleans up the mask's soft edges (see {@link refineCutout}).
 *
 * @param refine Edge-refinement overrides, or `false` to return the model's raw
 *               mask untouched.
 */
export async function removeImageBackground(
  input: File | Blob,
  onProgress?: BgProgress,
  quality?: BgQuality,
  refine: RefineOptions | false = {},
): Promise<Blob> {
  // Normalize up front — converts AVIF/etc. to PNG and throws a friendly
  // UnsupportedImageError for anything the browser can't decode.
  const normalized = await normalizeToPng(input);

  const { removeBackground } = await import('@imgly/background-removal');

  const device = await pickDevice();
  // Without an explicit choice, match the model to the backend: GPUs can afford
  // fp16, CPUs get the lighter quantized model.
  const chosen: BgQuality = quality ?? (device === 'gpu' ? 'balanced' : 'fast');

  // `best` isn't mirrored locally, so don't waste a round trip on 404s.
  const useLocal = SELF_HOSTED_QUALITIES.has(chosen) && (await localAssetsAvailable());
  const primaryPath = useLocal ? LOCAL_PUBLIC_PATH : CDN_PUBLIC_PATH;

  let cutout: Blob;
  try {
    cutout = await removeBackground(
      normalized,
      baseConfig(primaryPath, device, chosen, onProgress),
    );
  } catch (err) {
    // If we were on local and it failed for any reason, try the CDN once.
    if (!useLocal) throw err;
    console.warn('Self-hosted model failed, retrying via CDN…', err);
    cutout = await removeBackground(
      normalized,
      baseConfig(CDN_PUBLIC_PATH, device, chosen, onProgress),
    );
  }

  if (refine === false) return cutout;

  // The model hands back a soft, colour-contaminated edge; this is what turns
  // it into a clean cutout. Never let it take the whole result down.
  onProgress?.('Cleaning up edges…', 96);
  try {
    return await refineCutout(normalized, cutout, refine);
  } catch (err) {
    console.warn('Edge refinement failed, returning the raw cutout.', err);
    return cutout;
  }
}

/** Whether this browser will run inference on the GPU. */
export async function detectDevice(): Promise<'gpu' | 'cpu'> {
  return pickDevice();
}
