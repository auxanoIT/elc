"use client";

import { useState } from "react";
import { url } from "./data";
import type { Post } from "./editorial";

type PillarRef = {
  slug: string;
  name: string;
};

type RelatedServiceRef = {
  slug: string;
  name: string;
  line: string;
};

function readMinutes(post: Post): number {
  const words = [
    post.title,
    post.intro,
    ...post.sections.flatMap((s) => [s.heading, s.body]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 150));
}

export default function ServiceExploreBroadsheet({
  pillar,
  related,
  relatedPosts,
}: {
  pillar: PillarRef;
  related: RelatedServiceRef[];
  relatedPosts: Post[];
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <div className="subBroadsheet">
      <div className="subBroadChapter">
        <div className="subBroadRail">
          <h2 className="subBroadTitle">
            More in {pillar.name}
            <span>.</span>
          </h2>
          <a className="subBroadBack" href={url(pillar)}>
            ← Explore {pillar.name}
          </a>
        </div>

        <div className="subBroadServices">
          {related.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <a
                key={item.slug}
                href={url(item)}
                className={`subBroadRow${isActive ? " is-active" : ""}`}
                onPointerEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
              >
                <span className="subBroadNum">0{idx + 1}</span>
                <span className="subBroadText">
                  <span className="subBroadName">{item.name}</span>
                  <span className="subBroadLine">{item.line}</span>
                </span>
                <span className="subBroadEnd">
                  <span className="subBroadThumbWrap" aria-hidden="true">
                    <img
                      src={`/pillars/${item.slug}-1.webp`}
                      alt=""
                      width={144}
                      height={81}
                      loading="lazy"
                      decoding="async"
                      className="subBroadThumb"
                    />
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <>
          <hr className="subBroadDivider" />
          <div className="subBroadChapter">
            <div className="subBroadRail">
              <h2 className="subBroadTitle">
                Further
                <br />
                reading<span>.</span>
              </h2>
              <a className="subBroadBack" href="/blog">
                All insights
              </a>
            </div>

            <div className="subBroadArticles">
              {relatedPosts.map((post) => (
                <a
                  key={post.slug}
                  href={"/blog/" + post.slug}
                  className="subBroadArticle"
                >
                  <span className="subBroadArtCopy">
                    <span className="subBroadArtTitle">{post.title}</span>
                    <span className="subBroadArtIntro">{post.intro}</span>
                  </span>
                  <span className="subBroadArtMeta">
                    <span>{readMinutes(post)} min read</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
