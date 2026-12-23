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
    description:
      "AI consulting, machine learning models and connected devices for businesses and research teams.",
    iconSrc: "/logos/Braincore.png",
    businessUrl: "https://braincore.id",
  },
  {
    slug: "megalogic",
    title: "Megalogic",
    name: "Megalogic",
    description:
      "Custom web and mobile applications, landing pages and integration with existing CRM and content management systems.",
    iconSrc: "/logos/megalogic-white.svg",
    businessUrl: "https://megalogic.id",
  },
  {
    slug: "bizzagi",
    title: "Bizzagi",
    name: "Bizzagi",
    description:
      "Digital marketing for businesses, including social media management, advertising, content production and SEO.",
    iconSrc: "/logos/bizzagi-white.svg",
    businessUrl: "https://bizzagi.com",
  },
  {
    slug: "omniflow",
    title: "Omniflow",
    name: "Omniflow.id",
    description:
      "An ERP platform for managing sales, purchasing, inventory, accounting, point of sale and employee records.",
    iconSrc: "/logos/omniflow-white.svg",
    businessUrl: "https://omniflow.id",
  },
  {
    slug: "revolta",
    title: "Revolta",
    name: "Revolta.id",
    description:
      "Managed IT services for offices and businesses, covering networks, servers, monitoring, helpdesk and data recovery.",
    iconSrc: "/logos/revolta.svg",
    businessUrl: "https://revolta.id",
  },
  {
    slug: "orvix",
    title: "Orvix",
    name: "Orvix.id",
    description:
      "AI Gateway and data APIs for developers, plus cloud migration and infrastructure management for enterprises.",
    iconSrc: "/logos/orvix.svg",
    businessUrl: "https://orvix.id",
  },
  {
    slug: "ironline",
    title: "Ironline",
    name: "Ironline.id",
    description:
      "Independent full-spectrum cybersecurity covering penetration testing, threat monitoring, cloud hardening, and ISO 27001 or UU PDP readiness.",
    iconSrc: "/logos/ironline.svg",
    businessUrl: "https://ironline.id",
  },
] as const;

export function unitOrganization(unit: (typeof businessUnits)[number]) {
  return {
    "@type": "Organization",
    "@id": `${unit.businessUrl}/#organization`,
    name: unit.name,
    url: `${unit.businessUrl}/`,
  };
}
