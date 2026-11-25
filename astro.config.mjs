import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chrisjasonmcqueen.com',
  integrations: [tailwind(), sitemap({
    filter: (page) => !page.includes('/thanks') && !page.includes('/404'),
  })],
  build: {
    inlineStylesheets: 'auto',
  },
});
