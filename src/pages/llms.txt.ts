import type { APIRoute } from "astro";
import { getPosts } from "../lib/posts";
import { group } from "../data/businessUnits";

const before = `# Algo Network Indonesia

> Perusahaan induk berbasis di Jakarta dengan unit usaha di bidang AI, pengembangan software, ERP, cloud, managed IT, keamanan siber, dan pemasaran digital.

## Unit usaha

- [Braincore](https://braincore.id/): Konsultasi AI, machine learning, dan IoT.
- [Megalogic](https://megalogic.id/): Pengembangan aplikasi web, aplikasi mobile, dan landing page.
- [Omniflow](https://omniflow.id/): ERP dan sistem manajemen bisnis.
- [Orvix](https://orvix.id/): Cloud platform untuk developer dan layanan infrastruktur enterprise.
- [Revolta](https://revolta.id/): Managed IT services.
- [Bizzagi](https://bizzagi.com/): Digital marketing.
- [Ironline](https://ironline.id/): Keamanan siber menyeluruh (pentest, SOC/MDR, cloud hardening, ISO 27001, dan UU PDP).

## Profil unit dalam grup

- [Braincore untuk Proyek AI dan IoT](https://algonetwork.id/unit/braincore)
- [Megalogic, Aplikasi Web dan Mobile](https://algonetwork.id/unit/megalogic)
- [Omniflow dan Modul ERP Bisnis](https://algonetwork.id/unit/omniflow)
- [Orvix Cloud dan AI Gateway](https://algonetwork.id/unit/orvix)
- [Revolta dan Managed IT Services](https://algonetwork.id/unit/revolta)
- [Bizzagi dan Pemasaran Digital](https://algonetwork.id/unit/bizzagi)
- [Ironline dan Layanan Keamanan Siber](https://algonetwork.id/unit/ironline)

## Halaman penting

- [Beranda dan unit usaha](https://algonetwork.id/)
- [Blog](https://algonetwork.id/blog)

## Artikel blog
`;

const after = `## Profil resmi

- [Instagram](https://www.instagram.com/algonetwork)
- [LinkedIn](https://www.linkedin.com/company/algo-network)
`;

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).map((post) => `- [${post.data.title}](${new URL(`/blog/${post.id}`, group.url).href})`);
  return new Response(`${before}\n${posts.join("\n")}\n\n${after}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
