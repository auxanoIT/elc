"use client";

import { useMemo, useState } from "react";
import { pillars, services } from "./data";
import { clusterSummary, type Post } from "./editorial";
import { optimizeSanityImage } from "./media";

const thumbOverrides: Record<string, string> = {};

function resolveThumb(post: Post) {
  if (post.coverImage?.url) return optimizeSanityImage(post.coverImage.url, 640);
  return thumbOverrides[post.slug] || `/pillars/${post.service}-1.webp`;
}

function serviceName(slug: string) {
  return services.find((s) => s.slug === slug)?.name || slug;
}

const flagshipOrder = [
  "enterprise-website-development-cost-nigeria",
  "whatsapp-ai-agent-nigeria-business-guide",
  "ai-video-advertising-cost-nigeria",
];

// Show Digital & Technology first in the white cluster directory to match editorial focus.
const directoryOrder = [2, 1, 0, 3];

export function BlogHubClient({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState<string>("all");

  const clusters = useMemo(
    () => directoryOrder.map((idx) => clusterSummary(posts, idx)),
    [posts],
  );

  const filterOptions = useMemo(
    () => [
      { key: "all", label: "All" },
      ...pillars.map((p) => ({ key: p.slug, label: p.name })),
    ],
    [],
  );

  const spotlightGuides = useMemo(() => {
    const picked = flagshipOrder
      .map((slug) => posts.find((p) => p.slug === slug))
      .filter((p): p is Post => Boolean(p));
    if (picked.length === 3) return picked;
    return posts.filter((p) => p.clusterRole === "pillar").slice(0, 3);
  }, [posts]);

  const activeCluster = useMemo(
    () =>
      active === "all"
        ? null
        : clusters.find((c) => c.pillar.slug === active) || null,
    [active, clusters],
  );

  const visibleClusters = activeCluster ? [activeCluster] : clusters;

  return (
    <div className="bcHub">
      {/* Upper Obsidian Editorial Showcase Stage */}
      <section className="bcObsidian" aria-labelledby="bc-insights-heading">
        <div className="wrap">
          <div className="bcObsHead">
            <h1 id="bc-insights-heading">
              Insights<span>.</span>
            </h1>
            <p>
              Field notes across digital products, AI, and creative growth.
            </p>
          </div>

          <div
            className="bcFilterBar"
            role="group"
            aria-label="Filter insights by topic cluster"
          >
            {filterOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className="bcFilterPill"
                aria-pressed={active === opt.key}
                onClick={() => setActive(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {active === "all" ? (
            <div className="bcSpotGrid">
              {spotlightGuides.map((guide) => (
                <a
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  className="bcSpotCard"
                >
                  <img
                    src={resolveThumb(guide)}
                    alt={guide.coverImage?.alt || guide.title}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="bcSpotOverlay">
                    <h2>{guide.title}</h2>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            activeCluster?.pillarGuide && (
              <a
                href={`/blog/${activeCluster.pillarGuide.slug}`}
                className="bcSpotSingle"
              >
                <div className="bcSpotSingleMedia">
                  <img
                    src={resolveThumb(activeCluster.pillarGuide)}
                    alt={
                      activeCluster.pillarGuide.coverImage?.alt ||
                      activeCluster.pillarGuide.title
                    }
                    decoding="async"
                  />
                </div>
                <div className="bcSpotSingleBody">
                  <h2>{activeCluster.pillarGuide.title}</h2>
                  <p>{activeCluster.pillarGuide.intro}</p>
                  <span className="bcSpotBtn">Read guide</span>
                </div>
              </a>
            )
          )}
        </div>
      </section>

      {/* Lower Daylight White Topic Cluster Directory */}
      <div className="bcDirectory">
        <div className="wrap">
          {visibleClusters.map(({ pillar, pillarGuide, clusterPosts }) => {
            const rows =
              active === "all" &&
              spotlightGuides.some((g) => g.slug === pillarGuide?.slug)
                ? clusterPosts
                : pillarGuide
                  ? [pillarGuide, ...clusterPosts]
                  : clusterPosts;

            return (
              <section
                key={pillar.slug}
                id={pillar.slug}
                className="bcDirCluster"
                aria-labelledby={`dir-heading-${pillar.slug}`}
              >
                <div className="bcDirLeft">
                  <h2 id={`dir-heading-${pillar.slug}`}>{pillar.name}</h2>
                  <p>{pillar.intro}</p>
                  <a
                    href={`/services/${pillar.slug}`}
                    className="bcDirExplore"
                  >
                    Explore {pillar.name}
                  </a>
                </div>

                <div className="bcDirList">
                  {rows.length > 0 ? (
                    rows.map((post) => (
                      <a
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="bcDirRow"
                      >
                        <span className="bcDirThumb">
                          <img
                            src={resolveThumb(post)}
                            alt={post.coverImage?.alt || post.title}
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                        <span className="bcDirText">
                          <h3>{post.title}</h3>
                          <span className="bcDirMeta">
                            {serviceName(post.service)}
                            {post.readTime ? ` · ${post.readTime}` : ""}
                          </span>
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="bcDirEmpty">
                      New guides for this cluster are published directly from{" "}
                      <code>/studio</code>.
                    </p>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
