import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const page = (p) => resolve(import.meta.dirname, p);

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: page('index.html'),
        fi: page('fi/index.html'),
        forCompanies: page('for-companies/index.html'),
        yrityksille: page('fi/yrityksille/index.html'),
      },
    },
  },
});
