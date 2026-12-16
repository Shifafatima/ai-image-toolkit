import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { seoPrerender } from './vite-plugin-seo';
import { marketingTags } from './vite-plugin-marketing';
import { SITE } from './src/seo/content';

// https://vitejs.dev/config/
//
// Background removal runs single-threaded WASM in a Web Worker, so no
// cross-origin isolation is needed.
// Note: do NOT add COOP/COEP headers on the host — COEP blocks ad iframes.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Your production domain, e.g. https://lumacuttools.com — set it in .env.production
  // or in your host's environment variables. Used for canonical URLs + sitemap.
  const siteUrl = (env.VITE_SITE_URL || SITE.defaultUrl).replace(/\/+$/, '');

  return {
    // marketingTags must run before seoPrerender so every prerendered route gets the tags.
    plugins: [react(), marketingTags(env), seoPrerender(siteUrl)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        // ORT's WebGPU build without its 28.7 MB .wasm baked in; the worker
        // loads that file from chunks instead (Cloudflare's 25 MiB cap).
        'ort-webgpu-extern': path.resolve(
          __dirname,
          './node_modules/onnxruntime-web/dist/ort.webgpu.min.mjs',
        ),
      },
    },
    // The background-removal worker imports onnxruntime-web, which needs ES
    // module workers (code-splitting + import.meta.url for its .wasm file).
    worker: { format: 'es' },
    // Don't pre-bundle ORT in dev: it locates its .wasm relative to its own file.
    optimizeDeps: { exclude: ['onnxruntime-web', 'ort-webgpu-extern'] },
    server: {
      port: 5173,
      open: true,
    },
  };
});
