import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';

export default defineConfig({
  // GitHub Pages serves the demo from /react-example/
  base: '/react-example/',
  // the components use `import React`, so use the classic JSX runtime (React 16.7)
  plugins: [react({ jsxRuntime: 'classic' })],
  server: { port: 3000, open: true },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    // zinggrid ships ESM that registers a custom element; stub it in tests
    alias: { zinggrid: fileURLToPath(new URL('./src/test/zinggrid.js', import.meta.url)) }
  }
});
