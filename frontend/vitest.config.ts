import { resolve } from 'path';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  test: {
    globals: false,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    alias: [
      { find: 'store', replacement: resolve(__dirname, './src/scripts/store') },
      {
        find: 'modules',
        replacement: resolve(__dirname, './src/scripts/modules'),
      },
      {
        find: 'components',
        replacement: resolve(__dirname, './src/scripts/components'),
      },
    ],
  },
  plugins: [tsconfigPaths(), vue()],
});
