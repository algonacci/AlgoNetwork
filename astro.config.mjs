import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFile } from 'node:fs/promises';

const completeSitemap = {
  name: 'complete-sitemap',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      const xml = await readFile(new URL('sitemap.xml', dir), 'utf8');
      const listed = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc).pathname));
      const missing = pages
        .map(({ pathname }) => `/${pathname}`.replace(/(.)\/$/, '$1'))
        .filter((path) => path !== '/404' && !listed.has(path));
      if (missing.length) throw new Error(`Pages missing from src/pages/sitemap.xml.ts: ${missing.join(', ')}`);
    },
  },
};

export default defineConfig({
  markdown: { shikiConfig: { theme: "github-dark-default" } },
  vite: { plugins: [tailwindcss()] },
  integrations: [completeSitemap],
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Raleway',
      cssVariable: '--font-raleway',
      weights: ['500 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
