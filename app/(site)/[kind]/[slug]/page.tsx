import { services, pillars, url, serviceUrl } from "../../../data";
import {
  articles,
  extractBodyPlainText,
  projects,
  topic,
} from "../../../editorial";
import { CTA, Reading, End, Json } from "../../../blocks";
import { Lab } from "../../../ui";
import { ServicePillar } from "../../../creative-studio";
import CaseStudyStudio from "../../../case-study-studio";
import { ClusterArticleView } from "../../../blog-cluster";
import { caseStudySpecs } from "../../../case-study-data";
import { isPillarSlug, pillarContent } from "../../../pillar-content";
import { ORG_ID, videoObjectNode } from "../../../schema";
import { SITE_URL, absUrl } from "../../../site";
import { IST_SOLAR_VERTICAL_VIDEO } from "../../../video-catalog";
import { notFound, permanentRedirect } from "next/navigation";
export const revalidate = 1800;
type P = { params: Promise<{ kind: string; slug: string }> };
export async function generateStaticParams() {
  return [
    ...pillars.map((p) => ({ kind: "services", slug: p.slug })),
    ...projects.map((p) => ({ kind: "work", slug: p.slug })),
    ...(await articles()).map((p) => ({ kind: "blog", slug: p.slug })),
  ];
}
async function lookup({ params }: P) {
  const { kind, slug } = await params;
  const old: Record<string, string> = {
    "web-design-development": "/services/digital-technology/enterprise-websites",
    "crm-lead-nurturing": "/services/marketing-growth/lead-generation",
    "growth-consulting": "/services/marketing-growth",
  };
  if (kind === "services" && Object.hasOwn(old, slug))
    permanentRedirect(old[slug]);
  if (kind === "services") {
    const legacySub = services.find((s) => s.slug === slug);
    if (legacySub) permanentRedirect(url(legacySub));
  }
  const page =
      kind === "services" ? pillars.find((p) => p.slug === slug) : undefined,
    work = kind === "work" ? projects.find((p) => p.slug === slug) : undefined,
    post =
      kind === "blog"
        ? (await articles()).find((p) => p.slug === slug)
        : undefined;
  if (!page && !work && !post) notFound();
  return { page, work, post, slug, kind };
}
function trimMeta(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const cut = sliced.lastIndexOf(" ");
  return (cut > 80 ? sliced.slice(0, cut) : sliced).replace(/[,:;—-]+$/, "") + "…";
}

export async function generateMetadata(props: P) {
  const { page, work, post, slug, kind } = await lookup(props);
  const pillarSeo =
    page && isPillarSlug(page.slug) ? pillarContent[page.slug].seo : undefined;
  const title =
    pillarSeo?.metaTitle ||
    page?.name ||
    post?.seo?.metaTitle ||
    post?.title ||
    work?.name;
  const workDesc = work ? trimMeta(`${work.headline} ${work.choice}`) : undefined;
  const postRawDesc = post ? post.seo?.metaDescription || post.intro : undefined;
  const postFallbackBody =
    post?.sections[0]?.body || (post ? extractBodyPlainText(post.body) : "");
  const postDesc =
    post && postRawDesc && postRawDesc.trim().length < 70 && postFallbackBody
      ? trimMeta(`${postRawDesc} ${postFallbackBody}`)
      : postRawDesc;
  const description =
    pillarSeo?.metaDescription || page?.intro || postDesc || workDesc;
  const canonical = "/" + kind + "/" + slug;

  if (post) {
    const ogImg = absUrl(
      post.coverImage?.url || `/pillars/${post.service}-1.webp`,
      { stripQuery: true },
    );
    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
        type: "article",
        ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
        authors: [post.author || "Nobizara Editorial"],
        section: topic(post).name,
        images: [{ url: ogImg, alt: post.coverImage?.alt || post.title }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImg],
      },
    };
  }

  if (work) {
    const spec = caseStudySpecs[work.slug];
    const ogImg = absUrl(
      spec?.heroVideo?.poster || spec?.desktopImage || work.image,
      { stripQuery: true },
    );
    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
        type: "website",
        images: [{ url: ogImg, alt: work.name }],
        ...(spec?.heroVideo ? { videos: [{ url: spec.heroVideo.src }] } : {}),
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImg],
      },
    };
  }

  const ogImg = absUrl(`/nav/${slug}.webp`, { stripQuery: true });
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: [{ url: ogImg, alt: title || "Nobizara" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImg],
    },
  };
}
export default async function Detail(props: P) {
  const { page, work, post, slug } = await lookup(props);
  if (work) {
    const spec = caseStudySpecs[work.slug];
    if (spec) {
      const origin = SITE_URL;
      const curIdx = projects.findIndex((p) => p.slug === work.slug);
      const rotated =
        curIdx >= 0
          ? [...projects.slice(curIdx + 1), ...projects.slice(0, curIdx)]
          : projects.filter((p) => p.slug !== work.slug);
      const sameService = rotated.filter((p) => p.service === work.service);
      const seen = new Set<string>();
      const relatedProjects = [...sameService, ...rotated]
        .filter((p) => {
          if (p.slug === work.slug || seen.has(p.slug)) return false;
          seen.add(p.slug);
          return true;
        })
        .slice(0, 3)
        .map((p) => ({
          slug: p.slug,
          name: p.name,
          headline: p.headline,
          thumbSrc: caseStudySpecs[p.slug]?.desktopImage ?? p.image,
          serviceName: caseStudySpecs[p.slug]?.serviceName ?? "Case study",
        }));
      return (
        <>
          <Json
            data={{
              "@type": "CreativeWork",
              name: work.name,
              headline: work.headline,
              description: work.choice,
              url: origin + "/work/" + work.slug,
              image: absUrl(spec.desktopImage || work.image, {
                stripQuery: true,
              }),
              creator: { "@id": ORG_ID },
              about: {
                "@type": "Service",
                name: spec.serviceName,
                url: origin + serviceUrl(spec.serviceSlug),
              },
            }}
          />
          {spec.heroVideo && (
            <Json
              data={videoObjectNode({
                name: `${work.name} — ${spec.serviceName}`,
                description: spec.heroHeadline,
                contentUrl: spec.heroVideo.src,
                thumbnailUrl: spec.heroVideo.poster,
                pageUrl: "/work/" + work.slug,
              })}
            />
          )}
          {work.slug === "ist-solar-video" && (
            <Json
              data={videoObjectNode({
                name: IST_SOLAR_VERTICAL_VIDEO.title,
                description: IST_SOLAR_VERTICAL_VIDEO.description,
                contentUrl: IST_SOLAR_VERTICAL_VIDEO.content_loc,
                thumbnailUrl: IST_SOLAR_VERTICAL_VIDEO.thumbnail_loc,
                uploadDate: IST_SOLAR_VERTICAL_VIDEO.publication_date,
                pageUrl: "/work/" + work.slug,
              })}
            />
          )}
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
                  name: "Work",
                  item: origin + "/work",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: work.name,
                  item: origin + "/work/" + work.slug,
                },
              ],
            }}
          />
          <CaseStudyStudio
            work={work}
            spec={spec}
            relatedProjects={relatedProjects}
          />
        </>
      );
    }
    return (
      <main>
        <div className="wrap pad">
          <a href="/work">← All work</a>
          <h1>{work.name}</h1>
          <small>Case study · {work.credit}</small>
          <div className="grid space">
            {work.concept ? (
              <img className="poster" src={work.image} alt={work.name} />
            ) : (
              <div
                className="caseVisual"
                style={{
                  backgroundImage: "url(/work/" + work.slug + "-bg.webp)",
                  viewTransitionName: "project-" + work.slug,
                }}
              >
                <img src={work.image} alt={work.name + " desktop homepage"} />
                <img
                  src={"/work/" + work.slug + "-mobile.webp"}
                  alt="Mobile layout"
                />
              </div>
            )}
            <div>
              <h2>{work.headline}</h2>
              {[
                ["The brief", work.challenge],
                ["The idea", work.choice],
                ["Execution", work.execution],
                [
                  work.concept ? "What we would test" : "The enquiry",
                  work.outcome,
                ],
              ].map(([t, b]) => (
                <article key={t}>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </article>
              ))}
              <a className="more" href={serviceUrl(work.service)}>
                Explore the service
              </a>
            </div>
          </div>
        </div>
        <End slug={work.service} />
      </main>
    );
  }
  const all = await articles();
  if (post) {
    return <ClusterArticleView post={post} allPosts={all} />;
  }
  if (!page) notFound();
  if (isPillarSlug(page.slug)) {
    const origin = SITE_URL;
    const subItems = services.filter((s) => s.i === page.i);
    const activeConfig = pillarContent[page.slug];
    const faqs = activeConfig.notes.questions;
    return (
      <>
        <Json
          data={{
            "@type": "Service",
            name: page.name,
            description: page.intro,
            serviceType: page.name,
            url: origin + url(page),
            provider: { "@id": ORG_ID },
            areaServed: ["Nigeria", "Worldwide"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: page.name + " capabilities",
              itemListElement: subItems.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: s.name,
                  description: s.intro,
                  url: origin + url(s),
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
                name: page.name,
                item: origin + url(page),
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
        <ServicePillar key={page.slug} slug={page.slug} config={activeConfig} />
      </>
    );
  }
  const p = pillars[page.i],
    sub = services.find((s) => s.slug === page.slug),
    related = services.filter((s) => s.i === p.i && s.slug !== slug);
  const demo = [0, 1, 0, 2][p.i];
  return (
    <main>
      <Json
        data={{
          "@type": "Service",
          name: page.name,
          description: page.intro,
          provider: { "@type": "Organization", name: "Nobizara" },
          serviceType: p.name,
        }}
      />
      <div className="wrap pad grid landing">
        <div>
          <a href={sub ? url(p) : "/services"}>
            ← {sub ? p.name : "All services"}
          </a>
          <h1>{page.name}</h1>
          <p>{page.intro}</p>
          <CTA slug={slug} />
        </div>
        <div className={"scene s" + p.i}>
          {p.i === 0 ? (
            <img
              src={slug === "creative-campaigns" ? "/1.webp" : "/0.webp"}
              alt="Concept campaign"
            />
          ) : p.i === 1 ? (
            <img src="/nobizara.webp" alt="" />
          ) : (
            <Lab initial={demo} />
          )}
        </div>
      </div>
      <section className="night">
        <div className="wrap pad grid">
          <div>
            <h2>{page.line}</h2>
            <p>{page.detail}</p>
          </div>
          <div>
            {sub ? (
              <>
                <h3>What you get</h3>
                {sub.offer.map((v, i) => (
                  <div className="row" key={v}>
                    <small>0{i + 1}</small>
                    {v}
                  </div>
                ))}
                <a
                  className="more"
                  href={p.i === 0 ? "/work" : "/contact?service=" + slug}
                >
                  {p.i === 0 ? "See case studies" : "Request a project plan"}
                </a>
              </>
            ) : (
              related.map((s) => (
                <a className="row" href={url(s)} key={s.slug}>
                  {s.name}
                </a>
              ))
            )}
          </div>
        </div>
      </section>
      <section className="wrap pad grid">
        <div>
          <h3>{page.q}</h3>
          <p>{page.a}</p>
          <h3>How do we get a quote?</h3>
          <p>
            Share your goals, current setup and preferred launch date. We’ll
            outline the scope, milestones and costs for your review before work
            starts.
          </p>
        </div>
        <div>
          <h3>{sub ? "Related services" : "Other disciplines"}</h3>
          {(sub ? related : pillars.filter((x) => x.i !== p.i)).map((s) => (
            <a className="row" href={url(s)} key={s.slug}>
              {s.name}
            </a>
          ))}
        </div>
      </section>
      <section className="wash">
        <div className="wrap pad">
          <h3>Further reading</h3>
          <Reading items={all.filter((x) => topic(x).i === p.i)} />
        </div>
      </section>
      <End slug={slug} />
    </main>
  );
}
