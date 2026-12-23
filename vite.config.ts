import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const isSingle = process.env.SINGLE_FILE === '1';

export default defineConfig({
  plugins: isSingle ? [react(), viteSingleFile()] : [react()],
  base: './',
  build: {
    target: 'es2020',
    assetsInlineLimit: isSingle ? 100000000 : 4096,
  },
});
