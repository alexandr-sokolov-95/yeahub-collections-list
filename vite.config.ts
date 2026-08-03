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
          if (filename.includes('breakpoints.scss') || filename.includes('functions.scss')) {
            return source;
          }
          return `@use "styles/breakpoints" as *;\n@use "styles/functions" as *;\n${source}`;
        },
      },
    },
  },
  server: {
    port: 3000,
  },
});
