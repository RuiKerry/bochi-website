import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.bochi-knitwear.com',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.endsWith('/index.html') || page.endsWith('/en/index.html') || page.endsWith('/zh/index.html'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
