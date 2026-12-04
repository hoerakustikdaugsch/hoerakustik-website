// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// BASE_PATH wird nur für die Vorschau unter <name>.github.io/hoerakustik-website gesetzt.
// Mit eigener Domain (www.hoerakustik-daugsch.de) bleibt es bei '/'.
const base = process.env.BASE_PATH || '/';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.hoerakustik-daugsch.de',
  base,
  trailingSlash: 'ignore',
  // Adressen der alten Webflow-Website → neue Seiten (damit Google-Links und Lesezeichen weiter funktionieren)
  redirects: {
    '/about': '/ueber-mich/',
  },
  // /wissen/ ist vorerst nur eine Weiterleitung zur FAQ → nicht in die Sitemap.
  // Beim Einschalten des Blogs (BLOG_ENABLED in src/lib/blog.ts) diesen Filter entfernen.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/wissen/') && !page.endsWith('/about/') })],
});
