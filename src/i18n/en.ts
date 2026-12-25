import type { Dictionary } from ".";

export const en: Dictionary = {
  name: "English",
  code: "EN",
  locale: "en_US",
  site: {
    description:
      "Algo Network Indonesia is a Jakarta-based holding company whose units deliver AI, software, ERP, cloud, managed IT, cybersecurity and digital marketing solutions.",
    ogImageAlt: "Algo Network: one holding company, seven business units",
    schemaDescription:
      "A Jakarta-based holding company with business units in AI, software development, ERP, cloud, managed IT, cybersecurity and digital marketing.",
  },
  nav: {
    label: "Main",
    menu: "Menu",
    home: "Home",
    units: "Business units",
    about: "About us",
    expertise: "Expertise",
    blog: "Blog",
    contact: "Contact us",
  },
  footer: {
    units: "Business units",
    articles: "Articles",
    allArticles: "Our blog, written in Indonesian",
  },
  home: {
    title: "Algo Network Indonesia | Technology Group in Jakarta",
    heading: "One holding company, seven business units",
    intro:
      "Algo Network Indonesia is a technology holding company based in Jakarta. Our seven business units work in AI, software development, ERP, cloud infrastructure, managed IT, cybersecurity and digital marketing.",
    contact: "Contact us",
    unitsTitle: "Our business units",
    unitsIntro: "Read each unit's profile or visit its official website.",
    profile: (unit: string) => `${unit} profile`,
    clientsTitle: "Trusted by these companies and organizations",
    aboutTitle: "About Algo Network",
    aboutBefore: "Algo Network is the trading name of ",
    aboutAfter: ", the company behind all seven units. Each unit has its own field and its own website.",
    vision: "Vision",
    visionText: "Pioneering innovation in technology solutions to forge a brighter and more interconnected future",
    mission: "Mission",
    missionText: "Technology-enabled business empowerment, value creation via innovation, and dedication",
    figures: { units: "Business units", projects: "Projects", uptime: "Uptime guarantee", years: "Years" },
    fieldsTitle: "What we do:",
    fields: [
      "data and AI/ML solutions",
      "digital marketing",
      "software engineering",
      "management consulting",
      "media production",
      "digital education",
      "enterprise resource planning",
    ],
    teamTitle: "The team behind Algo Network",
    portrait: (name: string) => `Portrait of ${name}`,
    contactTitle: "Contact Algo Network Indonesia",
    contactIntro: "Tell us what you need and which business unit you would like to reach.",
    whatsapp: "Contact us on WhatsApp",
    whatsappText: "Hello, is this Algo Network? I would like to discuss my project",
  },
  unitPage: {
    breadcrumb: "Breadcrumb",
    home: "Home",
    visit: (host: string) => `Visit ${host}`,
    others: "Other units",
    all: "See all Algo Network Indonesia units",
    ogImageAlt: (unit: string) => `${unit}, a business unit of Algo Network`,
  },
  units: {
    braincore: {
      field: "AI",
      profileField: "AI and IoT projects",
      description: "AI consulting, machine learning models and connected devices for businesses and research teams.",
    },
    megalogic: {
      field: "Software development",
      profileField: "Web and mobile applications",
      description:
        "Custom web and mobile applications, landing pages and integration with existing CRM and content management systems.",
    },
    bizzagi: {
      field: "Digital marketing",
      profileField: "Digital marketing",
      description: "Digital marketing for businesses, including social media management, advertising, content production and SEO.",
    },
    omniflow: {
      field: "ERP",
      profileField: "Business ERP modules",
      description:
        "An ERP platform for managing sales, purchasing, inventory, accounting, point of sale and employee records.",
    },
    revolta: {
      field: "Managed IT",
      profileField: "Managed IT services",
      description:
        "Managed IT services for offices and businesses, covering networks, servers, monitoring, helpdesk and data recovery.",
    },
    orvix: {
      field: "Cloud infrastructure",
      profileField: "Cloud and AI Gateway",
      description:
        "AI Gateway and data APIs for developers, plus cloud migration and infrastructure management for enterprises.",
    },
    ironline: {
      field: "Cybersecurity",
      profileField: "Cybersecurity services",
      description:
        "Independent full-spectrum cybersecurity covering penetration testing, threat monitoring, cloud hardening, and ISO 27001 or UU PDP readiness.",
    },
  },
};
