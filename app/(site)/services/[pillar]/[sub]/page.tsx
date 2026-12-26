import { notFound, permanentRedirect } from "next/navigation";
import { Json } from "../../../../blocks";
import { pillars, services, url } from "../../../../data";
import { articles, topic } from "../../../../editorial";
import {
  getSubServiceFAQs,
  pillarVisuals,
  subServiceExtras,
} from "../../../../sub-service-content";
import SubServiceStudio from "../../../../sub-service-studio";
import { ORG_ID } from "../../../../schema";
import { SITE_URL, absUrl } from "../../../../site";

export const revalidate = 1800;

type P = { params: Promise<{ pillar: string; sub: string }> };

export function generateStaticParams() {
  return services.map((s) => ({
    pillar: pillars[s.i].slug,
    sub: s.slug,
  }));
}

async function lookup({ params }: P) {
  const { pillar, sub: subSlug } = await params;
  const sub = services.find((s) => s.slug === subSlug);
  if (!sub) notFound();
  const p = pillars[sub.i];
  if (p.slug !== pillar) permanentRedirect(url(sub));
  return { p, sub };
}

export async function generateMetadata(props: P) {
  const { p, sub } = await lookup(props);
  const ogImage = absUrl(`/pillars/${sub.slug}-1.webp`);
  return {
    title: `${sub.name} — ${p.name}`,
    description: sub.intro,
    alternates: { canonical: url(sub) },
    openGraph: {
      title: `${sub.name} | Nobizara`,
      description: sub.intro,
      url: url(sub),
      type: "website",
      images: [{ url: ogImage, alt: sub.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${sub.name} | Nobizara`,
      description: sub.intro,
      images: [ogImage],
    },
  };
}

export default async function SubServicePage(props: P) {
  const { p, sub } = await lookup(props);
  const all = await articles();
  const related = services.filter((s) => s.i === p.i && s.slug !== sub.slug);
  const relatedPosts = all.filter((x) => topic(x).i === p.i);
  const origin = SITE_URL;
  const faqs = getSubServiceFAQs(sub);
  const visual = pillarVisuals[p.i] ?? pillarVisuals[2];
  const extra = subServiceExtras[sub.slug];

  return (
    <>
      <Json
        data={{
          "@type": "Service",
          name: sub.name,
          description: sub.intro,
          serviceType: p.name,
          url: origin + url(sub),
          provider: { "@id": ORG_ID },
          areaServed: ["Nigeria", "Worldwide"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${sub.name} deliverables`,
            itemListElement: sub.offer.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item,
              },
            })),
          },
        }}
      />
      <Json
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: origin + "/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Services",
              item: origin + "/services",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: p.name,
              item: origin + url(p),
            },
            {
              "@type": "ListItem",
              position: 4,
              name: sub.name,
              item: origin + url(sub),
            },
          ],
        }}
      />
      <Json
        data={{
          "@type": "FAQPage",
          mainEntity: faqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: {
              "@type": "Answer",
              text: a,
            },
          })),
        }}
      />
      <SubServiceStudio
        key={sub.slug}
        pillar={p}
        sub={sub}
        related={related}
        relatedPosts={relatedPosts}
        visual={visual}
        extra={extra}
        faqs={faqs}
      />
    </>
  );
}
