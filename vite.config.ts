import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3010,
    cors: true,
  },
  build: {
    lib: {
      entry: {
        player: resolve(__dirname, 'src/player/index.ts'),
        config: resolve(__dirname, 'src/config/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vue', '@juuno-sdk/app-sdk'],
      output: {
        entryFileNames: '[name]/index.js',
      },
    },
  },
});
