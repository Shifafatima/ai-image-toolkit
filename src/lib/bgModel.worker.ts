/// <reference lib="webworker" />
/**
 * Background-removal inference worker.
 *
 * Runs entirely in the visitor's browser, off the main thread, so the page
 * never freezes while the model works. The main thread sends the image already
 * resized to the model's square input (RGBA bytes); we normalise it as the
 * model's manifest says and send back an 8-bit alpha mask of the same size.
 *
 * Backends, fastest first:
 *  1. WebGPU (the visitor's graphics card) — a few seconds per image. Needs
 *     ORT's 28.7 MB WebGPU WebAssembly file, which is over Cloudflare's 25 MiB
 *     per-asset cap, so it is self-hosted in chunks too (public/ort/webgpu/).
 *  2. Plain WebAssembly on the CPU — works everywhere, slower.
 * Any WebGPU failure (no adapter, unsupported op, driver error) silently falls
 * back to the CPU path.
 *
 * Models and the WebGPU runtime are self-hosted as 8 MiB chunks, verified
 * against their manifest's SHA-256 and kept in Cache Storage, so a visitor
 * downloads them only once.
 */
import type * as OrtNs from 'onnxruntime-web/wasm';
// Point the CPU build at its .wasm explicitly. Its own import.meta.url lookup
// breaks in the Vite dev server (the pre-bundled copy resolves to index.html).
import ortWasmUrl from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
// The WebGPU build's small JS glue. Its 28.7 MB .wasm is NOT bundled (that is
// over Cloudflare's 25 MiB cap); it comes from the chunks in public/ort/webgpu/.
import ortGpuGlueUrl from 'onnxruntime-web/ort-wasm-simd-threaded.asyncify.mjs?url';

type Ort = typeof OrtNs;
type Session = OrtNs.InferenceSession;

interface ManifestPart {
  file: string;
  size: number;
  sha256: string;
}
interface ChunkManifest {
  size: number;
  sha256: string;
  parts: ManifestPart[];
}
interface ModelManifest extends ChunkManifest {
  model: string;
  input: { name: string; size: number; mean: number[]; std: number[] };
  /** `sigmoid`: the output is logits. `minmax`: stretch the output to 0..1. */
  output: { name: string; normalize: 'sigmoid' | 'minmax' };
}
interface RuntimeManifest extends ChunkManifest {
  /** onnxruntime-web version the chunks were cut from; must match exactly. */
  ortVersion: string;
}

export type WorkerRequest =
  | {
      type: 'run';
      id: number;
      baseUrl: string;
      gpuRuntimeUrl: string;
      rgba: Uint8ClampedArray;
      size: number;
    }
  | { type: 'warmup'; id: number; baseUrl: string; gpuRuntimeUrl: string };

export type WorkerResponse =
  | { type: 'progress'; id: number; stage: 'download' | 'init' | 'infer'; pct: number }
  | {
      type: 'result';
      id: number;
      mask: Uint8Array;
      size: number;
      backend: 'webgpu' | 'wasm';
      ms: number;
    }
  /** `network`: a download kept failing, so the image itself is not at fault. */
  | { type: 'error'; id: number; message: string; network: boolean };

const CACHE_NAME = 'lumacut-models-v1';

function post(msg: WorkerResponse, transfer: Transferable[] = []) {
  (self as unknown as DedicatedWorkerGlobalScope).postMessage(msg, transfer);
}

// ---------------------------------------------------------------------------
// Chunked, verified, cached downloads
// ---------------------------------------------------------------------------

async function sha256Hex(buf: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function openCache(): Promise<Cache | null> {
  try {
    return 'caches' in self ? await caches.open(CACHE_NAME) : null;
  } catch {
    return null;
  }
}

/** A file that still could not be downloaded after every retry. */
class DownloadError extends Error {}

const MAX_ATTEMPTS = 5;

/**
 * Fetch a file and read its body, retrying dropped connections, server errors
 * and bodies that fail `verify`. The model is ~90 MB over a dozen requests, so
 * on an unstable connection one reset is likely and must not fail the whole run.
 */
async function download(
  url: string,
  init: RequestInit = {},
  verify?: (buf: ArrayBuffer) => Promise<boolean>,
): Promise<ArrayBuffer> {
  let reason = '';
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    if (attempt > 0) {
      // About 0.5, 1, 2 and 4 s, with jitter so parallel lanes don't retry in step.
      const wait = 500 * 2 ** (attempt - 1) * (1 + Math.random() * 0.5);
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
    try {
      // After a bad body, skip the HTTP cache in case it kept that copy.
      const res = await fetch(url, reason === 'corrupt' ? { ...init, cache: 'reload' } : init);
      if (res.ok) {
        const buf = await res.arrayBuffer();
        if (!verify || (await verify(buf))) return buf;
        reason = 'corrupt';
      } else {
        reason = `HTTP ${res.status}`;
        // Other 4xx answers won't change on a retry.
        if (res.status < 500 && res.status !== 408 && res.status !== 429) break;
      }
    } catch (err) {
      reason = err instanceof Error ? err.message : String(err);
    }
  }
  throw new DownloadError(`${url} failed to load (${reason}).`);
}

async function fetchPart(url: string, part: ManifestPart, cache: Cache | null) {
  if (cache) {
    const hit = await cache.match(url);
    if (hit) {
      const buf = await hit.arrayBuffer();
      if (buf.byteLength === part.size) return buf;
    }
  }
  const buf = await download(
    url,
    {},
    async (b) => b.byteLength === part.size && (await sha256Hex(b)) === part.sha256,
  );
  // Store a clean copy; a quota error just means no caching this time.
  if (cache) await cache.put(url, new Response(buf.slice(0))).catch(() => undefined);
  return buf;
}

async function fetchManifest<T>(baseUrl: string): Promise<T> {
  const buf = await download(`${baseUrl}manifest.json`, { cache: 'no-cache' });
  return JSON.parse(new TextDecoder().decode(buf)) as T;
}

/** Download every chunk (4 at a time) and join them into one buffer. */
async function loadChunks(
  baseUrl: string,
  manifest: ChunkManifest,
  onProgress?: (pct: number) => void,
): Promise<Uint8Array> {
  const cache = await openCache();
  const out = new Uint8Array(manifest.size);
  const offsets: number[] = [];
  manifest.parts.reduce((off, p) => (offsets.push(off), off + p.size), 0);
  let done = 0;
  let next = 0;
  const lane = async () => {
    while (next < manifest.parts.length) {
      const i = next++;
      const part = manifest.parts[i];
      const buf = await fetchPart(`${baseUrl}${part.file}`, part, cache);
      out.set(new Uint8Array(buf), offsets[i]);
      done += part.size;
      onProgress?.(done / manifest.size);
    }
  };
  await Promise.all([lane(), lane(), lane(), lane()]);
  return out;
}

// ---------------------------------------------------------------------------
// Runtimes
// ---------------------------------------------------------------------------

let cpuOrt: Promise<Ort> | null = null;
function getCpuOrt(): Promise<Ort> {
  if (!cpuOrt) {
    cpuOrt = (async () => {
      const ort = await import('onnxruntime-web/wasm');
      // Download the .wasm here: ORT's own fetch has no retry, and once it has
      // failed ORT refuses to start again until the page is reloaded.
      ort.env.wasm.wasmBinary = await download(ortWasmUrl);
      ort.env.wasm.numThreads = self.crossOriginIsolated
        ? Math.min(4, navigator.hardwareConcurrency || 1)
        : 1;
      ort.env.logLevel = 'error'; // exports log harmless constant-folding warnings
      return ort as unknown as Ort;
    })().catch((err) => {
      cpuOrt = null; // let the next attempt retry
      throw err;
    });
  }
  return cpuOrt;
}

/** Resolves to the WebGPU runtime, or null when this browser can't use it. */
let gpuOrt: Promise<Ort | null> | null = null;
function getGpuOrt(runtimeUrl: string): Promise<Ort | null> {
  if (!gpuOrt) {
    gpuOrt = (async () => {
      type Adapter = { features: { has(f: string): boolean } };
      const gpu = (
        navigator as Navigator & { gpu?: { requestAdapter(): Promise<Adapter | null> } }
      ).gpu;
      if (!gpu) return null;
      const adapter = await gpu.requestAdapter().catch(() => null);
      // The models are fp16; GPUs without half-precision shaders can't run them,
      // so don't download the 28.7 MB runtime for nothing.
      if (!adapter || !adapter.features.has('shader-f16')) return null;

      // `ort-webgpu-extern` is a Vite alias for ORT's WebGPU build that does not
      // bundle its .wasm (see vite.config.ts).
      const ort = (await import('ort-webgpu-extern')) as unknown as Ort;
      const manifest = await fetchManifest<RuntimeManifest>(runtimeUrl);
      if (manifest.ortVersion !== ort.env.versions.web) {
        console.warn(
          `WebGPU runtime chunks are for ORT ${manifest.ortVersion}, but ${ort.env.versions.web} is installed — run \`npm run ort:chunks\`. Using CPU.`,
        );
        return null;
      }
      const wasm = await loadChunks(runtimeUrl, manifest);
      ort.env.wasm.wasmPaths = { mjs: ortGpuGlueUrl };
      ort.env.wasm.wasmBinary = wasm.buffer as ArrayBuffer;
      ort.env.wasm.numThreads = 1;
      ort.env.logLevel = 'error';
      return ort;
    })().catch((err) => {
      console.warn('WebGPU unavailable, using CPU:', err);
      return null;
    });
  }
  return gpuOrt;
}

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------

interface Loaded {
  manifest: ModelManifest;
  model: Uint8Array;
  session: Session;
  ort: Ort;
  backend: 'webgpu' | 'wasm';
}

async function createSession(
  model: Uint8Array,
  gpuRuntimeUrl: string,
  preferGpu: boolean,
): Promise<Pick<Loaded, 'session' | 'ort' | 'backend'>> {
  if (preferGpu) {
    const ort = await getGpuOrt(gpuRuntimeUrl);
    if (ort) {
      try {
        const session = await ort.InferenceSession.create(model, {
          executionProviders: ['webgpu'],
          graphOptimizationLevel: 'all',
          logSeverityLevel: 3,
        });
        return { session, ort, backend: 'webgpu' };
      } catch (err) {
        console.warn('WebGPU session failed, using CPU:', err);
      }
    }
  }
  const ort = await getCpuOrt();
  const session = await ort.InferenceSession.create(model, {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all',
    logSeverityLevel: 3,
  });
  return { session, ort, backend: 'wasm' };
}

async function loadModel(baseUrl: string, gpuRuntimeUrl: string, id: number): Promise<Loaded> {
  const manifest = await fetchManifest<ModelManifest>(baseUrl);
  const model = await loadChunks(baseUrl, manifest, (pct) =>
    post({ type: 'progress', id, stage: 'download', pct }),
  );
  post({ type: 'progress', id, stage: 'init', pct: 0 });
  return { manifest, model, ...(await createSession(model, gpuRuntimeUrl, true)) };
}

/**
 * One model in memory at a time: two at once can exhaust the WASM heap, so
 * switching models releases the previous session first.
 */
let current: { baseUrl: string; promise: Promise<Loaded> } | null = null;

async function getLoaded(baseUrl: string, gpuRuntimeUrl: string, id: number) {
  if (current && current.baseUrl !== baseUrl) {
    const old = current.promise;
    current = null;
    await old.then((l) => l.session.release()).catch(() => undefined);
  }
  if (!current) {
    const entry = {
      baseUrl,
      promise: loadModel(baseUrl, gpuRuntimeUrl, id).catch((err) => {
        if (current === entry) current = null; // let the next attempt retry
        throw err;
      }),
    };
    current = entry;
  }
  return current.promise;
}

// ---------------------------------------------------------------------------
// Inference
// ---------------------------------------------------------------------------

/** Normalise RGBA bytes into the CHW float32 tensor the model expects. */
function toTensorData(rgba: Uint8ClampedArray, plane: number, mean: number[], std: number[]) {
  const out = new Float32Array(3 * plane);
  for (let i = 0; i < plane; i += 1) {
    out[i] = (rgba[4 * i] / 255 - mean[0]) / std[0];
    out[plane + i] = (rgba[4 * i + 1] / 255 - mean[1]) / std[1];
    out[2 * plane + i] = (rgba[4 * i + 2] / 255 - mean[2]) / std[2];
  }
  return out;
}

async function infer(l: Loaded, data: Float32Array): Promise<Float32Array> {
  const S = l.manifest.input.size;
  const input = new l.ort.Tensor('float32', data, [1, 3, S, S]);
  try {
    const out = await l.session.run({ [l.manifest.input.name]: input });
    const t = out[l.manifest.output.name] ?? out[l.session.outputNames[0]];
    // getData() copies GPU-resident outputs back; plain .data covers CPU.
    const raw = (await t.getData?.()) ?? t.data;
    return raw as Float32Array;
  } finally {
    input.dispose?.();
  }
}

function toMask(raw: Float32Array, normalize: 'sigmoid' | 'minmax'): Uint8Array {
  const mask = new Uint8Array(raw.length);
  if (normalize === 'sigmoid') {
    for (let i = 0; i < mask.length; i += 1) mask[i] = Math.round(255 / (1 + Math.exp(-raw[i])));
    return mask;
  }
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < raw.length; i += 1) {
    if (raw[i] < lo) lo = raw[i];
    if (raw[i] > hi) hi = raw[i];
  }
  const span = hi - lo || 1;
  for (let i = 0; i < mask.length; i += 1) mask[i] = Math.round(((raw[i] - lo) / span) * 255);
  return mask;
}

/** A GPU result that is all one value means the GPU path produced garbage. */
function looksBroken(raw: Float32Array): boolean {
  if (!raw.length) return true;
  let lo = raw[0];
  let hi = raw[0];
  for (let i = 0; i < raw.length; i += 1) {
    const v = raw[i];
    if (Number.isNaN(v)) return true;
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  return hi - lo < 1e-6;
}

self.onmessage = async (ev: MessageEvent<WorkerRequest>) => {
  const msg = ev.data;
  try {
    const loaded = await getLoaded(msg.baseUrl, msg.gpuRuntimeUrl, msg.id);
    if (msg.type === 'warmup') {
      post({
        type: 'result',
        id: msg.id,
        mask: new Uint8Array(0),
        size: 0,
        backend: loaded.backend,
        ms: 0,
      });
      return;
    }
    const { manifest } = loaded;
    const S = manifest.input.size;
    if (msg.size !== S) throw new Error(`Model expects ${S}px input, got ${msg.size}px.`);
    post({ type: 'progress', id: msg.id, stage: 'infer', pct: 0 });

    const data = toTensorData(msg.rgba, S * S, manifest.input.mean, manifest.input.std);
    const t0 = performance.now();
    let raw: Float32Array | null = null;
    try {
      raw = await infer(loaded, data);
      if (loaded.backend === 'webgpu' && looksBroken(raw)) {
        throw new Error('WebGPU returned an empty mask');
      }
    } catch (err) {
      if (loaded.backend !== 'webgpu') throw err;
      // GPU failed at run time: switch this model to the CPU for good.
      console.warn('WebGPU inference failed, retrying on CPU:', err);
      await loaded.session.release().catch(() => undefined);
      Object.assign(loaded, await createSession(loaded.model, msg.gpuRuntimeUrl, false));
      raw = await infer(loaded, data);
    }
    const mask = toMask(raw, manifest.output.normalize);
    post(
      {
        type: 'result',
        id: msg.id,
        mask,
        size: S,
        backend: loaded.backend,
        ms: Math.round(performance.now() - t0),
      },
      [mask.buffer],
    );
  } catch (err) {
    post({
      type: 'error',
      id: msg.id,
      message: err instanceof Error ? err.message : String(err),
      network: err instanceof DownloadError,
    });
  }
};
