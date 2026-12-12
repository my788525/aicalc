import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aicalc.xyz',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file'
  }
});
