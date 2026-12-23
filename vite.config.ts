import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// `yarn build` runs this config twice, then scripts/prerender.mjs:
//   vite build                               dist/, what the browser loads
//   vite build --ssr src/entry-server.tsx    dist-server/, which renders the page to HTML
//                                            at build time and never ships
// Vite 5, the one Vitest 2.1.9 runs on; bump the two together (Vitest 3 goes with Vite 6).
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  publicDir: isSsrBuild ? false : 'public',
  // One self-contained server file: React's CommonJS exports don't resolve as named ESM
  // imports under Node with Yarn PnP.
  ssr: { noExternal: true },
  build: {
    outDir: isSsrBuild ? 'dist-server' : 'dist',
    // Hashed files in dist/assets/: vercel.json caches that folder for a year.
    assetsDir: 'assets',
  },
}));
