import { pillars, services, url } from "./data";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_TAGLINE,
  SITE_URL,
  SITE_WHATSAPP,
  absUrl,
} from "./site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const HOME_FAQS: readonly (readonly [string, string])[] = [
  [
    "What does Nobizara do?",
    "Nobizara is a Nigerian creative AI and digital technology agency combining four core disciplines: Creative & Production, Artificial Intelligence, Digital & Technology, and Marketing & Growth. We design and build enterprise websites, custom software, mobile apps, AI agents, AI video campaigns, and measurable lead-generation systems.",
  ],
  [
    "Where is Nobizara based and who do you work with?",
    "Nobizara is based in Nigeria (West Africa Time) and partners with ambitious organisations across Nigeria, Africa, the United Kingdom, North America, and worldwide.",
  ],
  [
    "What services does Nobizara offer?",
    "We offer 20 specialised services across four pillars: Creative & Production (AI video ads, commercial video, motion graphics, brand storytelling, creative campaigns), Artificial Intelligence (custom AI development, AI agents, business automation, integrations, consulting), Digital & Technology (enterprise websites, e-commerce, custom software, mobile apps, UI/UX design), and Marketing & Growth (Google Ads, social media advertising, SEO & GEO, lead generation, conversion optimisation).",
  ],
  [
    "How does Nobizara approach a new project?",
    "Every engagement follows a six-stage process: Discover, Define, Design, Develop, Launch, and Evolve. We agree on business goals, metrics, and human approval gates before building or launching campaigns, and we provide full documentation and handover.",
  ],
  [
    "How can I start a project or contact Nobizara?",
    "You can submit a brief at https://nobizara.com/contact, email admin@nobizara.com, call us directly on +234 816 079 9990 (08160799990), or chat on WhatsApp at https://wa.me/2348160799990 to scope your goals, timeline, and budget.",
  ],
];

export function organizationNode() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: "Nobizara Studio",
    url: SITE_URL,
    slogan: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: absUrl("/brand/nobizara.svg"),
    },
    image: absUrl(DEFAULT_OG_IMAGE),
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    sameAs: [SITE_WHATSAPP],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: SITE_EMAIL,
        telephone: SITE_PHONE,
        contactType: "sales",
        areaServed: "Worldwide",
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        email: SITE_EMAIL,
        url: SITE_WHATSAPP,
        contactType: "customer support",
        areaServed: "Worldwide",
        availableLanguage: ["en"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "NG",
    },
    areaServed: ["Nigeria", "Africa", "United Kingdom", "United States", "Worldwide"],
    knowsAbout: [
      ...pillars.map((p) => p.name),
      ...services.map((s) => s.name),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nobizara Services",
      itemListElement: pillars.map((p) => ({
        "@type": "OfferCatalog",
        name: p.name,
        url: absUrl(url(p)),
        itemListElement: services
          .filter((s) => s.i === p.i)
          .map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.intro,
              url: absUrl(url(s)),
            },
          })),
      })),
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absUrl(item.path, { stripQuery: true }),
    })),
  };
}

export function faqNode(
  items:
    | readonly (readonly [string, string])[]
    | readonly { question: string; answer: string }[],
) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => {
      const q = Array.isArray(item) ? item[0] : (item as { question: string }).question;
      const a = Array.isArray(item) ? item[1] : (item as { answer: string }).answer;
      return {
        "@type": "Question",
        name: q,
        acceptedAnswer: {
          "@type": "Answer",
          text: a,
        },
      };
    }),
  };
}

export function videoObjectNode({
  name,
  description,
  contentUrl,
  thumbnailUrl,
  uploadDate = "2026-01-15T00:00:00+01:00",
  pageUrl,
}: {
  name: string;
  description: string;
  contentUrl: string;
  thumbnailUrl: string;
  uploadDate?: string;
  pageUrl?: string;
}) {
  return {
    "@type": "VideoObject",
    name,
    description,
    contentUrl,
    thumbnailUrl: absUrl(thumbnailUrl, { stripQuery: true }),
    uploadDate,
    publisher: { "@id": ORG_ID },
    ...(pageUrl ? { url: absUrl(pageUrl, { stripQuery: true }) } : {}),
  };
}
