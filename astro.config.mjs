import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://apoythress.github.io',
  base: '/APoythress/',
  integrations: [sitemap()],
  output: 'static',
});
