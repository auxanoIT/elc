import { ArrowLeft, BookOpen } from "lucide-react";
import type { ReactNode } from "react";
import { services, serviceUrl } from "./data";
import {
  clusterSummary,
  extractBodyHeadings,
  extractBodyPlainText,
  topic,
  type BodyBlock,
  type BodyMarkDef,
  type BodySpan,
  type BodyTextBlock,
  type Post,
} from "./editorial";
import { End, Json } from "./blocks";
import { BlogHubClient } from "./blog-hub-client";
import { ORG_ID } from "./schema";
import { SITE_URL, absUrl } from "./site";
import "./blog-cluster.css";

function safeHref(raw?: string): string | null {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim();
  return /^(https?:\/\/|mailto:|tel:|\/)/i.test(trimmed) ? trimmed : null;
}

function renderSpans(children: BodySpan[] = [], markDefs: BodyMarkDef[] = []) {
  const defMap = new Map(markDefs.map((d) => [d._key, d]));
  return children.map((span, idx) => {
    let node: ReactNode = span?.text ?? "";
    const marks = Array.isArray(span?.marks) ? span.marks : [];
    for (const mark of marks) {
      if (mark === "strong") {
        node = <strong key={`s-${idx}`}>{node}</strong>;
      } else if (mark === "em") {
        node = <em key={`e-${idx}`}>{node}</em>;
      } else if (mark === "underline") {
        node = (
          <span key={`u-${idx}`} className="bcUnderline">
            {node}
          </span>
        );
      } else if (mark === "code") {
        node = <code key={`c-${idx}`}>{node}</code>;
      } else {
        const def = defMap.get(mark);
        const href = def?._type === "link" ? safeHref(def.href) : null;
        if (href) {
          const isNewTab = Boolean(def?.openInNewTab) && /^https?:\/\//i.test(href);
          node = (
            <a
              key={`l-${idx}`}
              href={href}
              target={isNewTab ? "_blank" : undefined}
              rel={isNewTab ? "noopener noreferrer" : undefined}
            >
              {node}
            </a>
          );
        }
      }
    }
    return <span key={span._key || idx}>{node}</span>;
  });
}

function RichBody({ blocks }: { blocks: BodyBlock[] }) {
  const elements: ReactNode[] = [];
  let h2Count = 0;
  let listType: "bullet" | "number" | null = null;
  let listItems: BodyTextBlock[] = [];

  const flushList = (keyPrefix: string) => {
    if (!listType || listItems.length === 0) return;
    const rendered = listItems.map((li, idx) => (
      <li key={li._key || `${keyPrefix}-${idx}`}>
        {renderSpans(li.children, li.markDefs)}
      </li>
    ));
    elements.push(
      listType === "bullet" ? (
        <ul key={`ul-${keyPrefix}`}>{rendered}</ul>
      ) : (
        <ol key={`ol-${keyPrefix}`}>{rendered}</ol>
      ),
    );
    listType = null;
    listItems = [];
  };

  blocks.forEach((block, i) => {
    const key = block._key || `blk-${i}`;

    if (block._type === "block" && block.listItem) {
      if (listType && listType !== block.listItem) {
        flushList(`chg-${i}`);
      }
      listType = block.listItem;
      listItems.push(block);
      return;
    }

    flushList(`pre-${i}`);

    if (block._type === "image") {
      if (!block.url) return;
      const isWide = block.layout === "wide";
      elements.push(
        <figure
          key={key}
          className={isWide ? "bcInlineFigure isWide" : "bcInlineFigure"}
        >
          <img
            src={block.url}
            alt={block.alt || block.caption || ""}
            width={block.width}
            height={block.height}
            loading="lazy"
            decoding="async"
          />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>,
      );
      return;
    }

    if (block._type === "callout") {
      if (!block.text) return;
      elements.push(
        <aside key={key} className="bcCallout">
          {block.label && <strong className="bcCalloutLabel">{block.label}</strong>}
          <p>{block.text}</p>
        </aside>,
      );
      return;
    }

    if (block._type === "block") {
      const content = renderSpans(block.children, block.markDefs);
      if (block.style === "h2") {
        h2Count++;
        elements.push(
          <h2 key={key} id={`section-${h2Count}`}>
            {content}
          </h2>,
        );
      } else if (block.style === "h3") {
        elements.push(<h3 key={key}>{content}</h3>);
      } else if (block.style === "blockquote") {
        elements.push(<blockquote key={key}>{content}</blockquote>);
      } else {
        const rawText = (block.children || []).map((c) => c?.text || "").join("");
        if (rawText.trim()) {
          elements.push(<p key={key}>{content}</p>);
        }
      }
    }
  });

  flushList("end");
  return <>{elements}</>;
}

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
  const hasRichBody = Array.isArray(post.body) && post.body.length > 0;
  const tocItems = hasRichBody
    ? extractBodyHeadings(post.body)
    : post.sections.map((s, i) => ({ id: `section-${i + 1}`, text: s.heading }));
  const bodyPlain = hasRichBody
    ? extractBodyPlainText(post.body)
    : post.sections.map((s) => `${s.heading} ${s.body}`).join(" ");
  const wordCount = [post.title, post.intro, bodyPlain]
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
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.text}</a>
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
            {hasRichBody ? (
              <RichBody blocks={post.body!} />
            ) : (
              post.sections.map((s, i) => (
                <section key={i} id={`section-${i + 1}`}>
                  <h2>{s.heading}</h2>
                  {s.body
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                </section>
              ))
            )}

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
