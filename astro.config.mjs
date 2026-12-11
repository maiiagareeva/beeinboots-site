// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Placeholder until the final domain is confirmed (see docs/DEPLOY.md).
  site: 'https://maiiagareeva-beeinboots.vercel.app',
  output: 'static',
  integrations: [sitemap()],
  vite: {
    build: {
      // Keep font files as separate files: inlined as base64 they made the render-blocking CSS 54 KB
      // (06-qa-pass). Other small assets keep Vite's default behaviour.
      assetsInlineLimit: (file) => (file.endsWith('.woff2') || file.endsWith('.woff') ? false : undefined),
    },
  },
});
