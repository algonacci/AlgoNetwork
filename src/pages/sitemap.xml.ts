import type { APIRoute } from "astro";
import { getPosts } from "../lib/posts";
import { group } from "../data/businessUnits";
import { getProfiles } from "../data/profiles";
import { langs, localize, privacyPaths } from "../i18n";

const homeUpdated = new Date("2026-12-25");

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).map(({ id, data }) => ({ path: `/blog/${id}`, updated: data.updated ?? data.date }));
  const profiles = (await Promise.all(langs.map(getProfiles))).flat();
  const latestPost = new Date(Math.max(...posts.map(({ updated }) => updated.getTime())));
  const pages = [
    ...langs.map((lang) => ({ path: localize(lang, "/"), updated: homeUpdated, changefreq: "daily", priority: "1.00" })),
    ...langs.map((lang) => ({ path: privacyPaths[lang], updated: new Date("2026-12-28"), changefreq: "yearly", priority: "0.40" })),
    ...profiles.map(({ path, entry }) => ({ path, updated: entry.data.updated, changefreq: "monthly", priority: "0.80" })),
    { path: "/blog", updated: latestPost, changefreq: "weekly", priority: "0.80" },
    ...posts.map((post) => ({ ...post, changefreq: "monthly", priority: "0.70" })),
  ];
  const entries = pages.map(
    ({ path, updated, changefreq, priority }) => `  <url>
    <loc>${new URL(path, group.url).href}</loc>
    <lastmod>${updated.toISOString().slice(0, 10)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
