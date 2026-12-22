import { ArrowLeft, BookOpen } from "lucide-react";
import { services, serviceUrl } from "./data";
import { clusterSummary, topic, type Post } from "./editorial";
import { End, Json } from "./blocks";
import { BlogHubClient } from "./blog-hub-client";
import { ORG_ID } from "./schema";
import { SITE_URL, absUrl } from "./site";
import "./blog-cluster.css";

function formatDate(iso?: string) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function serviceName(slug: string) {
  return services.find((s) => s.slug === slug)?.name || slug;
}

export function BlogClusterHub({ posts }: { posts: Post[] }) {
  return (
    <main className="bcPage">
      <BlogHubClient posts={posts} />
      <End />
    </main>
  );
}

export function ClusterArticleView({
  post,
  allPosts,
}: {
  post: Post;
  allPosts: Post[];
}) {
  const origin = SITE_URL;
  const pillar = topic(post);
  const { pillarGuide, clusterPosts } = clusterSummary(allPosts, pillar.i);
  const isPillar = post.clusterRole === "pillar";
  const parentPillar =
    !isPillar && post.pillarPostSlug
      ? allPosts.find((p) => p.slug === post.pillarPostSlug) || pillarGuide
      : pillarGuide;
  const subName = serviceName(post.service);
  const pubDate = formatDate(post.publishedAt);
  const wordCount = [
    post.title,
    post.intro,
    ...post.sections.map((s) => `${s.heading} ${s.body}`),
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length;

  // Build ordered related reading: hand-picked first, then siblings in the same cluster
  const explicit = (post.relatedSlugs || [])
    .map((slug) => allPosts.find((p) => p.slug === slug))
    .filter((p): p is Post => Boolean(p && p.slug !== post.slug));
  const seen = new Set<string>([post.slug, ...explicit.map((p) => p.slug)]);
  const siblings = allPosts.filter(
    (p) => !seen.has(p.slug) && topic(p).i === pillar.i,
  );
  const related = [...explicit, ...siblings].slice(0, 6);

  return (
    <main className="bcArticlePage">
      <Json
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.seo?.metaDescription || post.intro,
          url: `${origin}/blog/${post.slug}`,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${origin}/blog/${post.slug}`,
          },
          articleSection: pillar.name,
          wordCount,
          inLanguage: "en",
          ...(post.seo?.targetKeyword
            ? { keywords: post.seo.targetKeyword }
            : {}),
          author: {
            "@type": "Organization",
            name: post.author || "Nobizara Editorial",
            url: origin,
          },
          publisher: { "@id": ORG_ID },
          ...(post.publishedAt
            ? { datePublished: post.publishedAt, dateModified: post.publishedAt }
            : {}),
          image: absUrl(
            post.coverImage?.url || `/pillars/${post.service}-1.webp`,
            { stripQuery: true },
          ),
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", ".bcArticleIntro", ".bcTakeaways"],
          },
          about: {
            "@type": "Service",
            name: subName,
            url: origin + serviceUrl(post.service),
          },
        }}
      />
      <Json
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Insights",
              item: `${origin}/blog`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: pillar.name,
              item: `${origin}/blog#${pillar.slug}`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: post.title,
              item: `${origin}/blog/${post.slug}`,
            },
          ],
        }}
      />
      {post.faqs && post.faqs.length > 0 && (
        <Json
          data={{
            "@type": "FAQPage",
            mainEntity: post.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }}
        />
      )}

      <article className="wrap bcArticleWrap">
        <div className="bcBackRow">
          <a href={`/blog#${pillar.slug}`} className="bcBackLink">
            <ArrowLeft size={15} aria-hidden="true" /> {pillar.name} Cluster
          </a>
          <span className="bcSubMeta">
            <a href={serviceUrl(post.service)}>{subName}</a>
          </span>
        </div>

        <header className="bcArticleHead">
          <div className="bcRoleRow">
            <span className={isPillar ? "bcBadgeHub" : "bcBadgeSpoke"}>
              {isPillar ? (
                <>
                  <BookOpen size={13} aria-hidden="true" /> Pillar Guide
                </>
              ) : (
                "Cluster Article"
              )}
            </span>
            {post.readTime && <span className="bcSubMeta">{post.readTime}</span>}
            {pubDate && <span className="bcSubMeta">{pubDate}</span>}
            {post.author && <span className="bcSubMeta">By {post.author}</span>}
          </div>

          <h1>{post.title}</h1>
          <p className="bcArticleIntro">{post.intro}</p>
        </header>

        {post.coverImage?.url && (
          <figure className="bcCoverFigure">
            <img
              src={post.coverImage.url}
              alt={post.coverImage.alt || post.title}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        )}

        {!isPillar && parentPillar && parentPillar.slug !== post.slug && (
          <a href={`/blog/${parentPillar.slug}`} className="bcParentBanner">
            <div>
              <span className="bcBadgeHub">Part of the {pillar.name} Cluster</span>
              <strong>Read the full Pillar Guide: {parentPillar.title}</strong>
            </div>
          </a>
        )}

        {post.keyTakeaways && post.keyTakeaways.length > 0 && (
          <section className="bcTakeaways" aria-label="Key takeaways">
            <h2>Key takeaways</h2>
            <ul>
              {post.keyTakeaways.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </section>
        )}

        <div className="bcBodyLayout">
          <aside className="bcToc" aria-label="In this article">
            <strong>In this article</strong>
            <ol>
              {post.sections.map((s, i) => (
                <li key={i}>
                  <a href={`#section-${i + 1}`}>{s.heading}</a>
                </li>
              ))}
              {post.faqs && post.faqs.length > 0 && (
                <li>
                  <a href="#article-faq">FAQ</a>
                </li>
              )}
            </ol>
          </aside>

          <div className="bcProse">
            {post.sections.map((s, i) => (
              <section key={i} id={`section-${i + 1}`}>
                <h2>{s.heading}</h2>
                {s.body
                  .split(/\n{2,}/)
                  .filter(Boolean)
                  .map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
              </section>
            ))}

            {post.faqs && post.faqs.length > 0 && (
              <section id="article-faq" className="bcFaq">
                <h2>Frequently asked questions</h2>
                {post.faqs.map((faq, idx) => (
                  <details key={idx} className="bcFaqItem" open={idx === 0}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </section>
            )}

            <div className="bcServiceCta">
              <div>
                <small>{pillar.name}</small>
                <strong>Need help with {subName.toLowerCase()}?</strong>
              </div>
              <a href={serviceUrl(post.service)} className="bcServiceBtn">
                Explore {subName}
              </a>
            </div>
          </div>
        </div>

        {(isPillar ? clusterPosts : related).length > 0 && (
          <section
            className="bcKeepReading"
            aria-labelledby="bc-related-heading"
          >
            <h2 id="bc-related-heading">
              {isPillar
                ? `Explore the ${pillar.name} Cluster`
                : `More in the ${pillar.name} Cluster`}
            </h2>
            <div className="bcRelatedGrid">
              {(isPillar ? clusterPosts : related).map((item) => (
                <a
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="bcSpokeCard"
                >
                  <div className="bcRoleRow">
                    <span
                      className={
                        item.clusterRole === "pillar"
                          ? "bcBadgeHub"
                          : "bcBadgeSpoke"
                      }
                    >
                      {item.clusterRole === "pillar"
                        ? "Pillar Guide"
                        : "Cluster Article"}
                    </span>
                    <span className="bcSubMeta">{serviceName(item.service)}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.intro}</p>
                  <span className="bcSpokeArrow" aria-hidden="true">
                    Read
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </article>

      <End slug={post.service} />
    </main>
  );
}
