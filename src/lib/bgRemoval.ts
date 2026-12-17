/**
 * Background removal, fully on-device.
 *
 * Model: ISNet "isnet-general-use" (Apache-2.0, https://github.com/xuebinqin/DIS),
 * the same network @imgly/background-removal used, converted to fp16 and run by
 * onnxruntime-web (MIT) inside a Web Worker — see ./bgModel.worker.ts. Nothing
 * is uploaded: the image never leaves the browser.
 *
 * This replaced @imgly/background-removal, whose AGPL-3.0 licence would have
 * required publishing the whole site's source or buying a commercial licence.
 * BiRefNet-lite (MIT) was tried as an optional second model and removed: it
 * dropped whole objects on product and multi-object photos.
 *
 * The model files (~87 MiB) are self-hosted in `public/models/isnet-fp16/` as
 * 8 MiB chunks, so they fit Cloudflare's 25 MiB-per-asset limit, and are cached
 * in the browser after the first run.
 */
import { refineCutout, type RefineOptions } from './matting';
import { canvasToBlob, formatLabel, get2d, loadImageElement, makeCanvas } from './image';
import type { WorkerRequest, WorkerResponse } from './bgModel.worker';

export type BgProgress = (stage: string, pct: number) => void;

/**
 * Which on-device model to run.
 * - `isnet`    — ISNet isnet-general-use (Apache-2.0), 1024px, ~87 MiB. Default:
 *                the most reliable on busy, multi-object scenes.
 */
export type BgModel = 'isnet';
/** @deprecated old name, kept so callers keep compiling. */
export type BgQuality = BgModel;

const MODELS: Record<BgModel, { dir: string; size: number }> = {
  isnet: { dir: 'isnet-fp16', size: 1024 },
};

/** Chunked WebGPU build of onnxruntime-web (see scripts/ort-chunks.mjs). */
const GPU_RUNTIME_URL = new URL(
  `${import.meta.env.BASE_URL}ort/webgpu/`,
  window.location.origin,
).toString();

function modelBaseUrl(model: BgModel): string {
  return new URL(
    `${import.meta.env.BASE_URL}models/${MODELS[model].dir}/`,
    window.location.origin,
  ).toString();
}

/** Thrown when the uploaded file can't be decoded by the browser. */
export class UnsupportedImageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UnsupportedImageError';
  }
}

/** Thrown when the AI model could not be downloaded, even after retries. */
export class ModelDownloadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ModelDownloadError';
  }
}

/** Formats every browser decodes natively. */
const NATIVE_INPUT_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

/**
 * Decode any browser-supported image (AVIF, GIF, BMP, TIFF, HEIC where the OS
 * supports it, …) into a clean PNG blob. Throws {@link UnsupportedImageError}
 * if the browser can't decode the file at all.
 */
async function normalizeToPng(input: File | Blob): Promise<Blob> {
  const type = (input as File).type || '';
  if (NATIVE_INPUT_TYPES.has(type)) return input;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(input);
  } catch {
    try {
      bitmap = await decodeViaImageElement(input);
    } catch {
      const label = type ? formatLabel(type.replace('image/', '')) : 'this';
      throw new UnsupportedImageError(
        `${label} images aren't supported. Please upload a PNG, JPG or WEBP file.`,
      );
    }
  }

  const canvas = makeCanvas(bitmap.width, bitmap.height);
  get2d(canvas).drawImage(bitmap, 0, 0);
  bitmap.close?.();
  try {
    return await canvasToBlob(canvas, 'png');
  } catch {
    throw new UnsupportedImageError('Could not process this image.');
  }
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

// ---------------------------------------------------------------------------
// Worker plumbing
// ---------------------------------------------------------------------------

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<
  number,
  {
    resolve: (r: { mask: Uint8Array; size: number }) => void;
    reject: (e: Error) => void;
    onProgress?: BgProgress;
  }
>();

function getWorker(): Worker {
  if (worker) return worker;
  worker = new Worker(new URL('./bgModel.worker.ts', import.meta.url), { type: 'module' });
  worker.onmessage = (ev: MessageEvent<WorkerResponse>) => {
    const msg = ev.data;
    const job = pending.get(msg.id);
    if (!job) return;
    if (msg.type === 'progress') {
      if (msg.stage === 'download') {
        job.onProgress?.('Loading AI model…', 10 + msg.pct * 60);
      } else if (msg.stage === 'init') {
        job.onProgress?.('Starting AI model…', 72);
      } else {
        job.onProgress?.('Removing background…', 78);
      }
      return;
    }
    pending.delete(msg.id);
    if (msg.type === 'result') {
      if (msg.size) console.info(`[bg-removal] ${msg.backend} inference: ${msg.ms} ms`);
      job.resolve({ mask: msg.mask, size: msg.size });
    }
    else job.reject(msg.network ? new ModelDownloadError(msg.message) : new Error(msg.message));
  };
  worker.onerror = (ev) => {
    const err = new Error(ev.message || 'Background removal worker crashed.');
    for (const job of pending.values()) job.reject(err);
    pending.clear();
    worker?.terminate();
    worker = null;
  };
  return worker;
}

type WorkerCall = { type: 'run'; rgba: Uint8ClampedArray; size: number } | { type: 'warmup' };

function callWorker(
  req: WorkerCall,
  model: BgModel,
  onProgress?: BgProgress,
): Promise<{ mask: Uint8Array; size: number }> {
  const id = nextId++;
  const w = getWorker();
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject, onProgress });
    const msg: WorkerRequest = {
      ...req,
      id,
      baseUrl: modelBaseUrl(model),
      gpuRuntimeUrl: GPU_RUNTIME_URL,
    };
    w.postMessage(msg, req.type === 'run' ? [req.rgba.buffer] : []);
  });
}

/** Start downloading and compiling the model ahead of time (e.g. on upload). */
const preloaded = new Set<BgModel>();
export function preloadBackgroundModel(model: BgModel = 'isnet'): void {
  if (preloaded.has(model)) return;
  preloaded.add(model);
  callWorker({ type: 'warmup' }, model).catch((err) => {
    preloaded.delete(model); // allow a retry later
    console.warn('Background model preload failed:', err);
  });
}

// ---------------------------------------------------------------------------
// Pre/post-processing
// ---------------------------------------------------------------------------

/** Squish the image to a size² square of RGBA bytes; the worker normalises them. */
function toModelInput(img: HTMLImageElement, S: number): Uint8ClampedArray {
  const canvas = makeCanvas(S, S);
  const ctx = get2d(canvas);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, S, S);
  return ctx.getImageData(0, 0, S, S).data;
}

/** Upscale the model's mask to the photo's size and use it as the alpha channel. */
async function composeCutout(
  img: HTMLImageElement,
  mask: Uint8Array,
  size: number,
): Promise<Blob> {
  const w = img.naturalWidth;
  const h = img.naturalHeight;

  const maskCanvas = makeCanvas(size, size);
  const maskCtx = get2d(maskCanvas);
  const maskData = maskCtx.createImageData(size, size);
  for (let i = 0; i < mask.length; i += 1) {
    maskData.data[4 * i] = 255;
    maskData.data[4 * i + 1] = 255;
    maskData.data[4 * i + 2] = 255;
    maskData.data[4 * i + 3] = mask[i];
  }
  maskCtx.putImageData(maskData, 0, 0);

  const scaled = makeCanvas(w, h);
  const scaledCtx = get2d(scaled);
  scaledCtx.imageSmoothingEnabled = true;
  scaledCtx.imageSmoothingQuality = 'high';
  scaledCtx.drawImage(maskCanvas, 0, 0, w, h);
  const alpha = scaledCtx.getImageData(0, 0, w, h).data;

  const out = makeCanvas(w, h);
  const outCtx = get2d(out);
  outCtx.drawImage(img, 0, 0);
  const pixels = outCtx.getImageData(0, 0, w, h);
  for (let i = 3; i < pixels.data.length; i += 4) pixels.data[i] = alpha[i];
  outCtx.putImageData(pixels, 0, 0);
  return canvasToBlob(out, 'png');
}

/**
 * Remove the background from an image, returning a transparent PNG blob.
 *
 * @param model    Which model to run (default `isnet`).
 * @param refine   Edge-refinement overrides, or `false` to return the model's
 *                 raw mask untouched.
 */
export async function removeImageBackground(
  input: File | Blob,
  onProgress?: BgProgress,
  model: BgModel = 'isnet',
  refine: RefineOptions | false = {},
): Promise<Blob> {
  const normalized = await normalizeToPng(input);
  let img: HTMLImageElement;
  try {
    img = await loadImageElement(normalized);
  } catch {
    throw new UnsupportedImageError('Could not read this image. Please try a PNG, JPG or WEBP.');
  }

  onProgress?.('Loading AI model…', 10);
  const { size: S } = MODELS[model];
  const rgba = toModelInput(img, S);
  const { mask, size } = await callWorker({ type: 'run', rgba, size: S }, model, onProgress);

  onProgress?.('Removing background…', 90);
  const cutout = await composeCutout(img, mask, size);
  if (refine === false) return cutout;

  onProgress?.('Cleaning up edges…', 96);
  try {
    return await refineCutout(normalized, cutout, refine);
  } catch (err) {
    console.warn('Edge refinement failed, returning the raw cutout.', err);
    return cutout;
  }
}
