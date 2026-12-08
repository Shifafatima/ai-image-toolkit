import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { seoPrerender } from './vite-plugin-seo';
import { marketingTags } from './vite-plugin-marketing';
import { SITE } from './src/seo/content';

// https://vitejs.dev/config/
//
// Cross-origin isolation (needed for multi-threaded background-removal WASM) is
// enabled client-side via `public/coi-serviceworker.js`, which works on any
// static host without server header configuration. See index.html.
// Note: do NOT add COOP/COEP headers on the host — COEP blocks ad iframes.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Your production domain, e.g. https://www.pixelforge.app — set it in .env.production
  // or in your host's environment variables. Used for canonical URLs + sitemap.
  const siteUrl = (env.VITE_SITE_URL || SITE.defaultUrl).replace(/\/+$/, '');

  return {
    // marketingTags must run before seoPrerender so every prerendered route gets the tags.
    plugins: [react(), marketingTags(env), seoPrerender(siteUrl)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5173,
      open: true,
    },
  };
});
