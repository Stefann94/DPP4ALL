import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // build day, used by src/lib/today.ts so prerendered date text matches the first browser render
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  server: { port: 5180, strictPort: false },
  // manifest: lets scripts/prerender.mjs find the CSS/JS chunks each prerendered page needs
  build: { manifest: true },
});
