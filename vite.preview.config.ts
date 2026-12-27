import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: 'docs/assets/preview',
  clearScreen: false,
  build: {
    outDir: 'docs/live-app',
    emptyOutDir: true,
  },
});
