import { defineConfig } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: path.join(root, 'src'),
  base: './',
  build: {
    outDir: path.join(root, process.env.VITE_OUT || 'dist'),
    emptyOutDir: true,
    target: 'es2022',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 8000,
    // Recovered chunks still carry the original build's `__vite__mapDeps`
    // preload lists, whose CSS hashes are stale. One stylesheet keeps every
    // style available; the preload helper treats a missing CSS link as
    // non-fatal (patched in src/assets/index-*.js).
    cssCodeSplit: false,
  },
});
