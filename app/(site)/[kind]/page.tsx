import { Directory, End, Json, Work } from "../../blocks";
import ServicesHub from "../../services-hub";
import AboutStudio from "../../about-studio";
import { BlogClusterHub } from "../../blog-cluster";
import { articles, projects } from "../../editorial";
import { aboutTeam } from "../../about-data";
import { ORG_ID, breadcrumbNode, videoObjectNode } from "../../schema";
import { DEFAULT_OG_IMAGE, SITE_URL, absUrl } from "../../site";
import { ABOUT_VIDEOS, REEL_VIDEOS } from "../../video-catalog";
import { team, pillars, services, markets, url } from "../../data";
import { notFound } from "next/navigation";
export const revalidate = 60;
const info: Record<string, string[]> = {
  services: [
    "Services",
    "Where should we start?",
    "Explore Nobizara’s four core disciplines and 20 specialised services across creative production, custom AI, enterprise digital platforms, and performance growth.",
  ],
  work: [
    "Work",
    "Inside the work.",
    "A look at the brief, the decisions behind each frame and how we would measure its effect.",
  ],
  blog: [
    "Insights",
    "Questions from the work.",
    "Practical field notes for teams making decisions about technology, creative production and customer acquisition.",
  ],
  about: [
    "About",
    "Why we built Nobizara.",
    "Every business begins with a vision. Nobizara grew from a question we kept asking. What stands between the business you run today and the one you want to build?",
  ],
};
type P = { params: Promise<{ kind: string }> };
export function generateStaticParams() {
  return Object.keys(info).map((kind) => ({ kind }));
}
export async function generateMetadata({ params }: P) {
  const { kind } = await params;
  if (!Object.hasOwn(info, kind)) notFound();
  if (kind === "about") {
    const title = "About Nobizara | Creative AI & Digital Agency in Nigeria";
    const description =
      "Meet Nobizara, a Nigerian creative AI agency building enterprise websites, custom AI solutions and marketing experiences that move businesses forward.";
    const ogImg = absUrl("/about/showreel-poster.webp");
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: "/about" },
      openGraph: {
        title,
        description,
        url: "/about",
        type: "website",
        images: [{ url: ogImg, alt: "Nobizara creative agency showreel" }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImg],
      },
    };
  }
  const ogByKind: Record<string, string> = {
    services: "/nav/digital-technology.webp",
    work: "/work/itshop.webp",
    blog: "/reel/4.webp",
  };
  const ogImage = absUrl(ogByKind[kind] || DEFAULT_OG_IMAGE);
  const metaTitle = info[kind][0] + " | Nobizara";
  return {
    title: info[kind][0],
    description: info[kind][2],
    alternates: { canonical: "/" + kind },
    openGraph: {
      title: metaTitle,
      description: info[kind][2],
      url: "/" + kind,
      type: "website",
      images: [{ url: ogImage, alt: info[kind][0] }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: info[kind][2],
      images: [ogImage],
    },
  };
}
export default async function Index({ params }: P) {
  const { kind } = await params;
  if (!Object.hasOwn(info, kind)) notFound();
  if (kind === "services") {
    const origin = SITE_URL;
    const capReel = REEL_VIDEOS[6];
    return (
      <>
        <Json
          data={{
            "@graph": [
              {
                "@type": "CollectionPage",
                name: "Nobizara Services",
                description: info.services[2],
                url: origin + "/services",
                isPartOf: { "@id": ORG_ID },
                mainEntity: {
                  "@type": "ItemList",
                  itemListElement: [
                    ...pillars.map((p, idx) => ({
                      "@type": "ListItem",
                      position: idx + 1,
                      name: p.name,
                      url: origin + url(p),
                    })),
                    ...services.map((s, idx) => ({
                      "@type": "ListItem",
                      position: pillars.length + idx + 1,
                      name: s.name,
                      url: origin + url(s),
                    })),
                  ],
                },
              },
              videoObjectNode({
                name: capReel.title,
                description: capReel.description,
                contentUrl: capReel.content_loc,
                thumbnailUrl: capReel.thumbnail_loc,
                uploadDate: capReel.publication_date,
                pageUrl: "/services",
              }),
              breadcrumbNode([
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
              ]),
            ],
          }}
        />
        <ServicesHub />
      </>
    );
  }
  if (kind === "about") {
    const origin = SITE_URL;
    const aboutTitle = "About Nobizara | Creative AI & Digital Agency in Nigeria";
    const aboutDesc =
      "Meet Nobizara, a Nigerian creative AI agency building enterprise websites, custom AI solutions and marketing experiences that move businesses forward.";
    return (
      <>
        <Json
          data={{
            "@graph": [
              {
                "@type": "AboutPage",
                name: aboutTitle,
                description: aboutDesc,
                url: origin + "/about",
                mainEntity: {
                  "@id": ORG_ID,
                  "@type": "Organization",
                  name: "Nobizara",
                  slogan: "Designed to Move Business Forward.",
                  logo: origin + "/brand/nobizara.svg",
                  url: origin,
                  areaServed: ["Nigeria", "Worldwide"],
                  employee: aboutTeam.map((m) => ({
                    "@type": "Person",
                    name: m.name || m.role,
                    jobTitle: m.role,
                    image: absUrl(m.photo, { stripQuery: true }),
                    worksFor: { "@id": ORG_ID },
                  })),
                },
              },
              videoObjectNode({
                name: ABOUT_VIDEOS[0].title,
                description: ABOUT_VIDEOS[0].description,
                contentUrl: ABOUT_VIDEOS[0].content_loc,
                thumbnailUrl: ABOUT_VIDEOS[0].thumbnail_loc,
                uploadDate: ABOUT_VIDEOS[0].publication_date,
                pageUrl: "/about",
              }),
              videoObjectNode({
                name: ABOUT_VIDEOS[1].title,
                description: ABOUT_VIDEOS[1].description,
                contentUrl: ABOUT_VIDEOS[1].content_loc,
                thumbnailUrl: ABOUT_VIDEOS[1].thumbnail_loc,
                uploadDate: ABOUT_VIDEOS[1].publication_date,
                pageUrl: "/about",
              }),
              breadcrumbNode([
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
              ]),
            ],
          }}
        />
        <AboutStudio />
      </>
    );
  }
  if (kind === "blog") {
    const posts = await articles();
    return (
      <>
        <Json
          data={{
            "@graph": [
              {
                "@type": "Blog",
                name: "Nobizara Insights",
                description: info.blog[2],
                url: SITE_URL + "/blog",
                publisher: { "@id": ORG_ID },
                mainEntityOfPage: {
                  "@type": "ItemList",
                  itemListElement: posts.map((p, idx) => ({
                    "@type": "ListItem",
                    position: idx + 1,
                    name: p.title,
                    url: `${SITE_URL}/blog/${p.slug}`,
                  })),
                },
              },
              breadcrumbNode([
                { name: "Home", path: "/" },
                { name: "Insights", path: "/blog" },
              ]),
            ],
          }}
        />
        <BlogClusterHub posts={posts} />
      </>
    );
  }
  const [, line, intro] = info[kind];
  return (
    <main>
      {kind === "work" && (
        <Json
          data={{
            "@graph": [
              {
                "@type": "CollectionPage",
                name: "Nobizara Work & Case Studies",
                description: info.work[2],
                url: SITE_URL + "/work",
                mainEntity: {
                  "@type": "ItemList",
                  itemListElement: projects.map((p, idx) => ({
                    "@type": "ListItem",
                    position: idx + 1,
                    name: p.name,
                    url: `${SITE_URL}/work/${p.slug}`,
                    image: absUrl(p.image, { stripQuery: true }),
                  })),
                },
              },
              breadcrumbNode([
                { name: "Home", path: "/" },
                { name: "Work", path: "/work" },
              ]),
            ],
          }}
        />
      )}
      <div className="wrap pad">
        <h1>{line}</h1>
        <p>{intro}</p>
        {kind === "work" ? (
          <Work />
        ) : kind === "services" ? (
          <Directory />
        ) : (
          <>
            <div className="space grid">
              <div className="brand-panel">
                <img src="/brand/nobizara-white.svg" alt="Nobizara" />
                <p>Designed to Move Business Forward.</p>
              </div>
              <div>
                <h2>Creativity with a purpose.</h2>
                <p>
                  Sometimes a buyer understands the product but can’t get a
                  quote. Sometimes a sales team spends half its day sorting
                  requests. A better campaign alone won’t fix either problem.
                </p>
                <p>
                  Based in Nigeria, we bring human creativity, artificial
                  intelligence, strategic marketing and digital engineering
                  together. We work with your team to change how customers find
                  you, how you respond and how the business grows.
                </p>
                <p>
                  <strong>We create to move businesses forward.</strong>
                </p>
              </div>
            </div>
            <section className="meaning">
              <small className="tag">Our name</small>
              <h2>Excellence in motion.</h2>
              <p>
                We invented the name Nobizara and gave its three parts a meaning
                of our own. Together they express excellence in motion with a
                clear vision for the future.
              </p>
              <div>
                {[
                  [
                    "NOBI",
                    "Nobility, excellence and integrity.",
                    "Give honest advice, even when a smaller project is the right answer.",
                  ],
                  [
                    "ZA",
                    "Energy, momentum and transformation.",
                    "Turn a promising idea into something a customer can try.",
                  ],
                  [
                    "RA",
                    "Vision, ambition and advancement.",
                    "Define the next milestone and how we’ll know we’ve reached it.",
                  ],
                ].map(([n, t, b]) => (
                  <article key={n}>
                    <h3>{n}</h3>
                    <strong>{t}</strong>
                    <p>{b}</p>
                  </article>
                ))}
              </div>
            </section>
            <h2>Our method.</h2>
            {[
              [
                "Trace the journey",
                "Start with a recent customer, the first message they saw and the point where they nearly stopped.",
              ],
              [
                "Test the difficult part",
                "Prototype the uncertain step first. A checkout, a script or an AI response should earn its place before we build the rest.",
              ],
              [
                "Stay through launch",
                "Agree who owns each handoff, document the tools and review what happens when real customers arrive.",
              ],
            ].map(([t, b]) => (
              <article key={t}>
                <h3>{t}</h3>
                <p>{b}</p>
              </article>
            ))}
            {team.length > 0 && <h2>Our people.</h2>}
            {team.map((t) => (
              <article key={t.name}>
                <h3>
                  {t.name} · {t.role}
                </h3>
                <p>{t.bio}</p>
              </article>
            ))}
            <h3>Who we help</h3>
            {markets.map(([s, n]) => (
              <a
                key={s}
                className="row"
                href={"/contact?industry=" + encodeURIComponent(n)}
              >
                {n}
              </a>
            ))}
          </>
        )}
      </div>
      <End />
    </main>
  );
}
