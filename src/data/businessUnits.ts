import type { Lang } from "../i18n";

export const group = {
  "@type": "Organization",
  "@id": "https://algonetwork.id/#organization",
  name: "Algo Network Indonesia",
  url: "https://algonetwork.id/",
} as const;

export const businessUnits = [
  {
    slug: "braincore",
    title: "Braincore",
    name: "Braincore.id",
    iconSrc: "/logos/Braincore.png",
    businessUrl: "https://braincore.id",
    englishUrl: "https://braincore.id/en",
  },
  {
    slug: "megalogic",
    title: "Megalogic",
    name: "Megalogic",
    iconSrc: "/logos/megalogic-white.svg",
    businessUrl: "https://megalogic.id",
    englishUrl: "https://megalogic.id/en",
  },
  {
    slug: "bizzagi",
    title: "Bizzagi",
    name: "Bizzagi",
    iconSrc: "/logos/bizzagi-white.svg",
    businessUrl: "https://bizzagi.com",
    englishUrl: "https://bizzagi.com/en",
  },
  {
    slug: "omniflow",
    title: "Omniflow",
    name: "Omniflow.id",
    iconSrc: "/logos/omniflow-white.svg",
    businessUrl: "https://omniflow.id",
    englishUrl: "https://omniflow.id/en",
  },
  {
    slug: "revolta",
    title: "Revolta",
    name: "Revolta.id",
    iconSrc: "/logos/revolta.svg",
    businessUrl: "https://revolta.id",
    englishUrl: "https://revolta.id/en",
  },
  {
    slug: "orvix",
    title: "Orvix",
    name: "Orvix.id",
    iconSrc: "/logos/orvix.svg",
    businessUrl: "https://orvix.id",
    englishUrl: "https://orvix.id/en",
  },
  {
    slug: "ironline",
    title: "Ironline",
    name: "Ironline.id",
    iconSrc: "/logos/ironline.svg",
    businessUrl: "https://ironline.id",
    englishUrl: "https://ironline.id",
  },
] as const;

export const siteUrl = (unit: (typeof businessUnits)[number], lang: Lang) =>
  lang === "en" ? unit.englishUrl : unit.businessUrl;

export function unitOrganization(unit: (typeof businessUnits)[number]) {
  return {
    "@type": "Organization",
    "@id": `${unit.businessUrl}/#organization`,
    name: unit.name,
    url: `${unit.businessUrl}/`,
  };
}
