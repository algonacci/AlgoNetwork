import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFile, writeFile } from 'node:fs/promises';

const site = 'https://algonetwork.id';

// public/sitemap.xml stays the source for Indonesian pages; each English page reuses its Indonesian entry.
const englishSitemap = {
  name: 'english-sitemap',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      const file = new URL('sitemap.xml', dir);
      const xml = await readFile(file, 'utf8');
      const entries = new Map([...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map(([block]) => [block.match(/<loc>([^<]+)<\/loc>/)[1], block]));
      const added = pages
        .map(({ pathname }) => `/${pathname}`.replace(/\/$/, ''))
        .filter((path) => path === '/en' || path.startsWith('/en/'))
        .sort()
        .map((path) => {
          const source = `${site}${path.slice(3) || '/'}`;
          if (!entries.has(source)) throw new Error(`No Indonesian sitemap entry for ${path}`);
          return entries.get(source).replace(`<loc>${source}</loc>`, `<loc>${site}${path}</loc>`);
        });
      await writeFile(file, xml.replace('</urlset>', `${added.map((block) => `    ${block}\n`).join('')}</urlset>`));
    },
  },
};

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  integrations: [englishSitemap],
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
