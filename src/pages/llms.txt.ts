import type { APIRoute } from "astro";
import { getPosts } from "../lib/posts";
import { group } from "../data/businessUnits";
import { getProfiles } from "../data/profiles";
import { t } from "../i18n";

const before = `# Algo Network Indonesia

> Perusahaan induk berbasis di Jakarta dengan unit usaha di bidang AI, pengembangan software, ERP, cloud, managed IT, keamanan siber, dan pemasaran digital.

## Unit usaha

- [Braincore](https://braincore.id/): Konsultasi AI, machine learning, dan IoT.
- [Megalogic](https://megalogic.id/): Pengembangan aplikasi web, aplikasi mobile, dan landing page.
- [Omniflow](https://omniflow.id/): ERP dan sistem manajemen bisnis.
- [Orvix](https://orvix.id/): Cloud platform untuk developer dan layanan infrastruktur enterprise.
- [Revolta](https://revolta.id/): Managed IT services.
- [Bizzagi](https://bizzagi.com/): Platform Service-as-a-Software (117 SKU layanan web, SEO & GEO, iklan, optimasi marketplace, dan operasional digital dengan harga terbuka).
- [Ironline](https://ironline.id/): Keamanan siber menyeluruh (pentest, SOC/MDR, cloud hardening, ISO 27001, dan UU PDP).

## Profil unit dalam grup

- [Braincore untuk Proyek AI dan IoT](https://algonetwork.id/unit/braincore)
- [Megalogic, Aplikasi Web dan Mobile](https://algonetwork.id/unit/megalogic)
- [Omniflow dan Modul ERP Bisnis](https://algonetwork.id/unit/omniflow)
- [Orvix Cloud dan AI Gateway](https://algonetwork.id/unit/orvix)
- [Revolta dan Managed IT Services](https://algonetwork.id/unit/revolta)
- [Bizzagi — Web, SEO/GEO & Iklan](https://algonetwork.id/unit/bizzagi)
- [Ironline dan Layanan Keamanan Siber](https://algonetwork.id/unit/ironline)

## Halaman penting

- [Beranda dan unit usaha](https://algonetwork.id/)
- [Blog](https://algonetwork.id/blog)
- [Kebijakan privasi](https://algonetwork.id/privasi)
`;

const after = `## Profil resmi

- [Instagram](https://www.instagram.com/algonetwork)
- [LinkedIn](https://www.linkedin.com/company/algo-network)
`;

export const GET: APIRoute = async () => {
  const link = (title: string, path: string) => `- [${title}](${new URL(path, group.url).href})`;
  const english = [link(t("en").home.heading, "/en"), link(t("en").privacy.title, "/en/privacy"), ...(await getProfiles("en")).map(({ entry, path }) => link(entry.data.title, path))];
  const posts = (await getPosts()).map((post) => link(post.data.title, `/blog/${post.id}`));
  return new Response(`${before}\n## English pages\n\n${english.join("\n")}\n\n## Artikel blog\n\n${posts.join("\n")}\n\n${after}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
