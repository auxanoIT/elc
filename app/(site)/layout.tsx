import { DM_Sans } from "next/font/google";
import "../style.css";
import "../closing.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-dm-sans",
});
import { SiteChrome } from "../site-chrome";
import { articles, extractBodyHeadings, projects } from "../editorial";
import { pillars, services, pages, url, serviceUrl } from "../data";
import { sectors } from "../sectors";
import { aboutTeam } from "../about-data";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
  absUrl,
} from "../site";
import type { Entry } from "../guide-engine";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default:
      "Nobizara — Enterprise websites, custom AI and marketing in Nigeria",
    template: "%s | Nobizara",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Creative Technology & AI Agency",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Nobizara — Enterprise websites, custom AI and marketing in Nigeria",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: absUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: "Nobizara — Designed to Move Business Forward.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nobizara — Enterprise websites, custom AI and marketing in Nigeria",
    description: SITE_DESCRIPTION,
    images: [absUrl(DEFAULT_OG_IMAGE)],
  },
};

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const allArticles = await articles();

  const entries: Entry[] = [
    // Direct contact & primary navigation
    {
      title: "WhatsApp Nobizara",
      href: "https://wa.me/2348160799990",
      summary:
        "Chat directly with Nobizara on WhatsApp (+234 816 079 9990) for fast answers and quotes.",
      kind: "Contact",
      external: true,
      actionLabel: "Open WhatsApp",
      answer:
        "Message Nobizara directly on WhatsApp at +234 816 079 9990 for quick questions, project briefs, or instant quotes.",
      priority: 9,
    },
    {
      title: "Call Nobizara (+234 816 079 9990)",
      href: "tel:+2348160799990",
      summary: "Speak directly with our team on +234 816 079 9990 (Nigeria · WAT).",
      kind: "Contact",
      actionLabel: "Call now",
      answer:
        "Call Nobizara directly on +234 816 079 9990 (Nigeria · WAT), or send a quick message on WhatsApp.",
      priority: 9,
    },
    {
      title: "Start a project",
      href: "/contact",
      summary:
        "Tell us about your goals, budget and timeline so we can scope your project and send a tailored proposal.",
      kind: "Contact",
      actionLabel: "Open project brief",
      answer:
        "Share your goals, scope, and timeline in our quick brief—we will respond with a tailored plan and estimate.",
      priority: 9,
    },
    {
      title: "All Services",
      href: "/services",
      summary:
        "Explore all four Nobizara service pillars: Creative & Production, Artificial Intelligence, Digital & Technology, and Marketing & Growth.",
      kind: "Page",
      keywords: pillars.map((p) => p.name).join(" "),
      actionLabel: "View all services",
      priority: 8,
    },
    {
      title: "Our Work & Case Studies",
      href: "/work",
      summary:
        "Browse enterprise websites, mobile apps, custom AI systems, and AI video campaigns built by Nobizara.",
      kind: "Page",
      keywords: projects.map((p) => p.name).join(" "),
      actionLabel: "Browse work",
      priority: 8,
    },
    {
      title: "Insights & Blog",
      href: "/blog",
      summary:
        "Read practical guides on enterprise websites, custom AI, creative production, SEO, and performance marketing.",
      kind: "Page",
      actionLabel: "Read insights",
      priority: 7,
    },
    {
      title: "About Nobizara",
      href: "/about",
      summary:
        "Meet our Nigerian creative AI agency bringing design, engineering, and marketing together.",
      kind: "Agency",
      keywords: "studio company mission location lagos nigeria leadership team",
      answer:
        "Nobizara is a Nigerian creative AI agency bringing design, technology, and marketing together to move businesses forward.",
      actionLabel: "About us",
      priority: 8,
    },
    {
      title: "What we believe",
      href: "/about#ab-believe-heading",
      summary:
        "Our five operating principles—from starting with the business to making complexity feel simple.",
      kind: "Agency",
      related: "/about",
      actionLabel: "Our principles",
      priority: 4,
    },
    {
      title: "Our approach",
      href: "/#approach",
      summary:
        "Follow a project from Discover through Define, Design, Develop, Launch, and Evolve.",
      kind: "Agency",
      keywords: "process methodology workflow phases timeline",
      actionLabel: "See process",
      priority: 6,
    },
    {
      title: "Industries we serve",
      href: "/#industries",
      summary:
        "See how we tailor websites, AI, and growth campaigns across real estate, healthcare, energy, logistics, finance, and retail.",
      kind: "Agency",
      keywords: sectors.map((s) => `${s.name} ${s.description}`).join(" "),
      actionLabel: "View industries",
      priority: 6,
    },
    {
      title: "Why Nobizara",
      href: "/#why-nobizara",
      summary:
        "Why ambitious organisations choose one connected studio for design, AI, engineering, and growth.",
      kind: "Agency",
      actionLabel: "Why Nobizara",
      priority: 5,
    },
    {
      title: "Home",
      href: "/",
      summary:
        "Return to the Nobizara homepage for our showreel, selected work, approach, and service pillars.",
      kind: "Page",
      actionLabel: "Go home",
      priority: 3,
    },

    // 4 Service Pillars
    ...pillars.map((p) => ({
      title: p.name,
      href: url(p),
      summary: p.intro,
      kind: "Pillar",
      keywords: `${p.slug} ${p.line} ${p.detail} ${p.q} ${p.a}`,
      answer: `${p.intro} ${p.a}`,
      actionLabel: "Explore pillar",
      priority: 6,
    })),

    // 20 Sub-Services
    ...services.map((s) => {
      const parent = pillars[s.i];
      return {
        title: s.name,
        href: url(s),
        summary: s.intro,
        kind: "Service",
        related: url(parent),
        keywords: `${s.slug} ${parent.name} ${s.line} ${s.offer.join(" ")} ${s.q} ${s.a} ${s.detail}`,
        answer: `${s.intro} ${s.a}`,
        actionLabel: "Explore service",
        priority: 7,
      };
    }),

    // All Case Studies
    ...projects.map((p) => ({
      title: p.name,
      href: "/work/" + p.slug,
      summary: p.headline + " " + p.choice,
      kind: "Case study",
      related: serviceUrl(p.service),
      keywords: `${p.slug} ${p.credit} ${p.service} ${p.challenge} ${p.execution} ${p.outcome}`,
      answer: `${p.headline} ${p.choice}`,
      actionLabel: "Read case study",
      priority: 5,
    })),

    // All Blog Articles
    ...allArticles.map((p) => ({
      title: p.title,
      href: "/blog/" + p.slug,
      summary: p.intro,
      kind: "Insight",
      related: serviceUrl(p.service),
      keywords: `${p.slug} ${p.service} ${p.seo?.targetKeyword || ""} ${(p.keyTakeaways || []).join(" ")} ${p.sections.map((s) => s.heading).join(" ")} ${extractBodyHeadings(p.body).map((h) => h.text).join(" ")}`,
      actionLabel: "Read insight",
      priority: 4,
    })),

    // All Team Members
    ...aboutTeam.map((m) => ({
      title: `${m.name} — ${m.role}`,
      href: "/about#ab-leadership-heading",
      summary: `${m.role} specialising in ${m.discipline.toLowerCase()}.`,
      kind: "Team",
      related: "/about",
      keywords: `${m.name} ${m.role} ${m.discipline} team leadership staff member`,
      answer: `${m.name} is Nobizara's ${m.role}, specialising in ${m.discipline.toLowerCase()}.`,
      actionLabel: "Meet the team",
      priority: 5,
    })),
  ];

  // Ensure unused import safety check passes
  void pages;

  const expertiseLinks = [
    ["Enterprise Websites", "enterprise-websites"],
    ["Software Development", "custom-software"],
    ["Custom AI Solutions", "custom-ai-development"],
    ["Creative Marketing", "marketing-growth"],
    ["AI Video Production", "ai-video-ads"],
  ].map(([name, slug]) => ({ name, slug, href: serviceUrl(slug) }));

  return (
    <html lang="en" className={dmSans.variable}>
      <head>
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body id="top">
        <SiteChrome
          entries={entries}
          expertiseLinks={expertiseLinks}
          contactEmail={SITE_EMAIL}
          officeAddress={process.env.OFFICE_ADDRESS || "Nigeria · WAT"}
          year={new Date().getFullYear()}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
