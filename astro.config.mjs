import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://github.com/APoythress',
  integrations: [sitemap()],
  output: 'static',
});
