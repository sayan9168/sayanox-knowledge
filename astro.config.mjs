// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://<username>.github.io/sayanox-knowledge/
// Change `site` and `base` if you use a custom domain or different repo name.
export default defineConfig({
  site: 'https://sayan9168.github.io',
  base: '/sayanox-knowledge',
  output: 'static',
  build: {
    format: 'directory'
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark'
    }
  }
});
