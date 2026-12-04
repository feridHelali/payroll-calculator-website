import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://payroll-calculator-83hz.onrender.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404'), changefreq: 'monthly' })],
  build: { inlineStylesheets: 'auto' },
  markdown: { syntaxHighlight: false },
  // CSP par empreintes (script-src / style-src) écrite par Astro dans chaque page. Aucune source externe :
  // pas de formulaire tiers, pas de vidéo, pas de police distante. render.yaml répète la politique en en-tête HTTP.
  security: { csp: true },
});
