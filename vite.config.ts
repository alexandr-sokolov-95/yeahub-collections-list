import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.resolve(__dirname, 'src')],
        additionalData: (source: string, filename: string) => {
          // защита от самоимпорта — breakpoints.scss не должен инклудить сам себя
          if (filename.includes('breakpoints.scss')) return source;
          return `@use "styles/breakpoints" as *;\n${source}`;
        },
      },
    },
  },
  server: {
    port: 3000,
  },
});
