/**
 * Splits onnxruntime-web's WebGPU (asyncify) WebAssembly file into 8 MiB chunks under
 * public/ort/webgpu/, with a manifest the background-removal worker verifies.
 *
 * Why: the file is ~29 MB and Cloudflare refuses static assets over 25 MiB.
 * Re-run after upgrading onnxruntime-web:  npm run ort:chunks
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CHUNK = 8 * 1024 * 1024;
const pkgDir = join(process.cwd(), 'node_modules', 'onnxruntime-web');
const { version } = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
const wasm = readFileSync(join(pkgDir, 'dist', 'ort-wasm-simd-threaded.asyncify.wasm'));
const outDir = join(process.cwd(), 'public', 'ort', 'webgpu');

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const sha = (b) => createHash('sha256').update(b).digest('hex');
const parts = [];
for (let off = 0, i = 0; off < wasm.length; off += CHUNK, i += 1) {
  const buf = wasm.subarray(off, Math.min(off + CHUNK, wasm.length));
  const file = `part-${String(i).padStart(2, '0')}.bin`;
  writeFileSync(join(outDir, file), buf);
  parts.push({ file, size: buf.length, sha256: sha(buf) });
}
writeFileSync(
  join(outDir, 'manifest.json'),
  `${JSON.stringify(
    {
      file: 'ort-wasm-simd-threaded.asyncify.wasm',
      ortVersion: version,
      license: 'MIT (onnxruntime-web)',
      size: wasm.length,
      sha256: sha(wasm),
      parts,
    },
    null,
    2,
  )}\n`,
);
console.log(`ORT ${version}: ${parts.length} chunks in ${outDir} (${readdirSync(outDir).length - 1} files)`);
