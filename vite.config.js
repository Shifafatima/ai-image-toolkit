import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
// https://vitejs.dev/config/
//
// Cross-origin isolation (needed for multi-threaded background-removal WASM) is
// enabled client-side via `public/coi-serviceworker.js`, which works on any
// static host without server header configuration. See index.html.
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        port: 5173,
        open: true,
    },
});
