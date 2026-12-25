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
    field: "AI",
    fieldId: "Proyek AI dan IoT",
    description:
      "AI consulting, machine learning models and connected devices for businesses and research teams.",
    iconSrc: "/logos/Braincore.png",
    businessUrl: "https://braincore.id",
  },
  {
    slug: "megalogic",
    title: "Megalogic",
    name: "Megalogic",
    field: "Software development",
    fieldId: "Aplikasi web dan mobile",
    description:
      "Custom web and mobile applications, landing pages and integration with existing CRM and content management systems.",
    iconSrc: "/logos/megalogic-white.svg",
    businessUrl: "https://megalogic.id",
  },
  {
    slug: "bizzagi",
    title: "Bizzagi",
    name: "Bizzagi",
    field: "Digital marketing",
    fieldId: "Pemasaran digital",
    description:
      "Digital marketing for businesses, including social media management, advertising, content production and SEO.",
    iconSrc: "/logos/bizzagi-white.svg",
    businessUrl: "https://bizzagi.com",
  },
  {
    slug: "omniflow",
    title: "Omniflow",
    name: "Omniflow.id",
    field: "ERP",
    fieldId: "Modul ERP bisnis",
    description:
      "An ERP platform for managing sales, purchasing, inventory, accounting, point of sale and employee records.",
    iconSrc: "/logos/omniflow-white.svg",
    businessUrl: "https://omniflow.id",
  },
  {
    slug: "revolta",
    title: "Revolta",
    name: "Revolta.id",
    field: "Managed IT",
    fieldId: "Managed IT services",
    description:
      "Managed IT services for offices and businesses, covering networks, servers, monitoring, helpdesk and data recovery.",
    iconSrc: "/logos/revolta.svg",
    businessUrl: "https://revolta.id",
  },
  {
    slug: "orvix",
    title: "Orvix",
    name: "Orvix.id",
    field: "Cloud infrastructure",
    fieldId: "Cloud dan AI Gateway",
    description:
      "AI Gateway and data APIs for developers, plus cloud migration and infrastructure management for enterprises.",
    iconSrc: "/logos/orvix.svg",
    businessUrl: "https://orvix.id",
  },
  {
    slug: "ironline",
    title: "Ironline",
    name: "Ironline.id",
    field: "Cybersecurity",
    fieldId: "Layanan keamanan siber",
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
