import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://apoythress.net',
  integrations: [sitemap()],
  output: 'static',
});
