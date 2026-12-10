import { defineConfig } from 'vite';
import { juunoApp } from '@juuno-sdk/vite-plugin';

export default defineConfig({
  plugins: [juunoApp()],
});
