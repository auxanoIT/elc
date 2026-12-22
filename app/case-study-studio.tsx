"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Compass,
  Cpu,
  CreditCard,
  Database,
  Eye,
  FileSearch,
  Flame,
  GitBranch,
  Globe,
  Laptop,
  Layers,
  Lock,
  Network,
  Palette,
  Pause,
  Play,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Target,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { serviceUrl } from "./data";
import { optimizeVideoUrl } from "./media";
import type { Project } from "./editorial";
import type { CaseStudyIcon, CaseStudySpec } from "./case-study-data";
import "./case-study-studio.css";

export type RelatedCaseStudyCard = {
  slug: string;
  name: string;
  headline: string;
  thumbSrc: string;
  serviceName: string;
};

const iconMap: Record<CaseStudyIcon, LucideIcon> = {
  activity: Activity,
  cpu: Cpu,
  database: Database,
  fileSearch: FileSearch,
  gitBranch: GitBranch,
  layers: Layers,
  lock: Lock,
  network: Network,
  shieldCheck: ShieldCheck,
  wrench: Wrench,
  compass: Compass,
  creditCard: CreditCard,
  eye: Eye,
  flame: Flame,
  globe: Globe,
  laptop: Laptop,
  palette: Palette,
  server: Server,
  sliders: SlidersHorizontal,
  sparkles: Sparkles,
  sun: Sun,
  target: Target,
  users: Users,
  zap: Zap,
  checkCircle: CheckCircle2,
};

function Watermark() {
  return (
    <svg viewBox="-4 -3 57 54" className="csCloseMark" aria-hidden="true">
      {[1.14, 1.07, 1].map((scale) => (
        <path
          key={scale}
          transform={`translate(24.5 24) scale(${scale}) translate(-24.5 -24)`}
          d="M1 43 9 11Q10.5 5 17 5H22L13 43ZM17 43l8-34 6 17 5-21h12l-8 32q-1.5 6-8 6h-4l-7-17Z"
        />
      ))}
    </svg>
  );
}

export default function CaseStudyStudio({
  work,
  spec,
  relatedProjects,
}: {
  work: Project;
  spec: CaseStudySpec;
  relatedProjects: RelatedCaseStudyCard[];
}) {
  const [playing, setPlaying] = useState(false);
  const pageRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const pausedByUserRef = useRef(false);

  const servicePath = serviceUrl(spec.serviceSlug);

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid || !spec.heroVideo) return;
    const rawSrc = spec.heroVideo.src;
    const optSrc = optimizeVideoUrl(rawSrc, 1280);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pausedByUserRef.current = reduced;

    let visible = true;
    const sync = () => {
      if (pausedByUserRef.current || !visible || document.hidden) {
        vid.pause();
        return;
      }
      if (!vid.src) vid.src = optSrc;
      vid.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.1 },
    );
    observer.observe(vid);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      vid.pause();
    };
  }, [spec.heroVideo, work.slug]);

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid || !spec.heroVideo) return;
    if (vid.paused) {
      pausedByUserRef.current = false;
      if (!vid.src) vid.src = optimizeVideoUrl(spec.heroVideo.src, 1280);
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      pausedByUserRef.current = true;
      vid.pause();
      setPlaying(false);
    }
  };

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const viewportCutoff = window.innerHeight * 0.96;

    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top <= viewportCutoff) {
        node.classList.add("is-revealed");
      }
    });

    root.classList.add("csMotionReady");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
    );

    nodes.forEach((node) => {
      if (!node.classList.contains("is-revealed")) {
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
      root.classList.remove("csMotionReady");
    };
  }, [work.slug]);

  return (
    <main className="csPage" ref={pageRef}>
      {/* 1. Obsidian Cinematic Hero */}
      <section className="csHero" aria-labelledby="cs-title">
        <div className="csWrap">
          <nav aria-label="Breadcrumb" className="csCrumbs">
            <a href="/work">Work</a>
            <span aria-hidden="true">/</span>
            <a href={servicePath}>{spec.serviceName}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{work.name}</span>
          </nav>

          <h1 id="cs-title">
            {work.name}
            <span>.</span>
          </h1>
          <p className="csLead">{spec.heroHeadline}</p>

          <dl className="csSpecs">
            <div>
              <dt>Industry</dt>
              <dd>{spec.clientIndustry}</dd>
            </div>
            <div>
              <dt>Engagement</dt>
              <dd>{spec.engagementType}</dd>
            </div>
            <div>
              <dt>Service</dt>
              <dd>
                <a href={servicePath}>{spec.serviceName}</a>
              </dd>
            </div>
            <div>
              <dt>Markets</dt>
              <dd>{spec.markets}</dd>
            </div>
          </dl>

          {spec.heroVideo ? (
            <div className="csStage csStageCinema">
              <div className="csDesktopFrame csCinemaFrame">
                <video
                  ref={heroVideoRef}
                  poster={spec.heroVideo.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={spec.desktopAlt}
                  onPlaying={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onError={(e) => {
                    const v = e.currentTarget;
                    if (spec.heroVideo && v.src !== spec.heroVideo.src) {
                      v.src = spec.heroVideo.src;
                      if (!pausedByUserRef.current) v.play().catch(() => {});
                    }
                  }}
                />
                <button
                  type="button"
                  className="csVideoToggle"
                  onClick={toggleHeroVideo}
                  aria-label={playing ? "Pause film" : "Play film"}
                >
                  {playing ? (
                    <Pause size={16} aria-hidden="true" />
                  ) : (
                    <Play size={16} aria-hidden="true" />
                  )}
                  <span>{playing ? "Pause film" : "Play film"}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="csStage">
              <div className="csDesktopFrame">
                <img
                  src={spec.desktopImage}
                  alt={spec.desktopAlt}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="csMobileFrame">
                <img
                  src={spec.mobileImage}
                  alt={spec.mobileAlt}
                  decoding="async"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Client & Project Overview (Daylight White) */}
      <section className="csBand csLight" aria-labelledby="overview-heading">
        <div className="csWrap">
          <div className="csSpread" data-reveal>
            <div className="csSpreadLeft">
              <h2 id="overview-heading">
                Project overview<span>.</span>
              </h2>
              <div className="csOverviewMeta">
                <span className="csMetaKey">{spec.overview.scopeLabel}</span>
                <p className="csMetaVal">{spec.overview.scopeValue}</p>
              </div>
              <div className="csOverviewMeta">
                <span className="csMetaKey">Practice</span>
                <p className="csMetaVal">{spec.practice}</p>
              </div>
            </div>

            <div className="csSpreadRight">
              <p className="csEditorialLead">{spec.overview.summary}</p>
              <div className="csMandateRow">
                <span className="csMetaKey">Strategic mandate</span>
                <p>{spec.overview.mandate}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Business Challenges (Daylight Stone) */}
      <section className="csBand csStone" aria-labelledby="challenges-heading">
        <div className="csWrap">
          <h2 id="challenges-heading" className="csSectionTitle" data-reveal>
            {spec.challengesHeading}
          </h2>

          <ol className="csIndexList" data-reveal>
            {spec.challenges.map((item) => (
              <li className="csIndexRow" key={item.num}>
                <span className="csIndexNum">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Research & Strategic Insights (Daylight White + Dark Quote Block) */}
      <section className="csBand csLight" aria-labelledby="research-heading">
        <div className="csWrap">
          <h2 id="research-heading" className="csSectionTitle" data-reveal>
            {spec.research.heading}
          </h2>

          <div className="csInsightGrid" data-reveal>
            {spec.research.insights.map((insight, idx) => (
              <article className="csInsightCol" key={insight.title}>
                <span className="csInsightIdx">0{idx + 1}</span>
                <h3>{insight.title}</h3>
                <p>{insight.body}</p>
              </article>
            ))}
          </div>

          <figure className="csQuoteBox" data-reveal>
            <blockquote>“{spec.research.inflectionQuote}”</blockquote>
            <figcaption>{spec.research.inflectionAttribution}</figcaption>
          </figure>
        </div>
      </section>

      {/* 8. Brand & Design System (Daylight White) */}
      <section className="csBand csLight" aria-labelledby="design-heading">
        <div className="csWrap">
          <div className="csSpread" data-reveal>
            <div className="csSpreadLeft">
              <h2 id="design-heading">
                Brand &amp; design system<span>.</span>
              </h2>
              <p className="csDesignSub">{spec.designSystem.heading}</p>
            </div>
            <div className="csSpreadRight">
              <p className="csBodyLead">{spec.designSystem.rationale}</p>
              <div className="csPrinciplesRow">
                {spec.designSystem.principles.map((p) => {
                  const Icon = iconMap[p.icon] ?? ShieldCheck;
                  return (
                    <span key={p.text}>
                      <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                      {p.text}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="csSwatchGrid" data-reveal>
            {spec.designSystem.swatches.map((swatch) => (
              <div className="csSwatchItem" key={swatch.hex + swatch.name}>
                <div
                  className="csSwatchChip"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="csSwatchInfo">
                  <strong>{swatch.name}</strong>
                  <span className="csSwatchHex">{swatch.hex}</span>
                  <span className="csSwatchRole">{swatch.role}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="csTypeSpecimen" data-reveal>
            <span className="csMetaKey">{spec.designSystem.typeSpecimen.family}</span>
            <p className="csTypeSample">{spec.designSystem.typeSpecimen.sample}</p>
            <p className="csTypeMeta">{spec.designSystem.typeSpecimen.meta}</p>
          </div>
        </div>
      </section>

      {/* 11. Before & After Transformation (Daylight White) */}
      <section className="csBand csLight" aria-labelledby="transform-heading">
        <div className="csWrap">
          <h2 id="transform-heading" className="csSectionTitle" data-reveal>
            {spec.transformationHeading}
          </h2>

          <div className="csCompareWrap" data-reveal>
            <table className="csCompareTable">
              <thead>
                <tr>
                  <th scope="col">Dimension</th>
                  <th scope="col">Before</th>
                  <th scope="col">After</th>
                </tr>
              </thead>
              <tbody>
                {spec.transformation.map((row) => (
                  <tr key={row.dimension}>
                    <th scope="row">{row.dimension}</th>
                    <td className="csCellBefore">{row.before}</td>
                    <td className="csCellAfter">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 13. Authentic Client Testimonial (Conditional — omitted if unverified) */}
      {spec.testimonial && (
        <section className="csBand csLight" aria-label="Client testimonial">
          <div className="csWrap">
            <figure className="csTestimonial" data-reveal>
              <blockquote>“{spec.testimonial.quote}”</blockquote>
              <figcaption>
                <strong>{spec.testimonial.author}</strong> —{" "}
                {spec.testimonial.role}, {spec.testimonial.company}
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* 14. Related Case Studies (Obsidian) */}
      {relatedProjects.length > 0 && (
        <section
          className="csBand csDark csRelatedBand"
          aria-labelledby="related-heading"
        >
          <div className="csWrap">
            <div className="csRelatedHead" data-reveal>
              <h2 id="related-heading">
                Related case studies<span>.</span>
              </h2>
              <a className="csAllWorkLink" href="/work">
                All work
              </a>
            </div>

            <div className="csRelatedGrid" data-reveal>
              {relatedProjects.map((item) => (
                <a
                  className="csRelatedCard"
                  href={`/work/${item.slug}`}
                  key={item.slug}
                >
                  <div className="csRelatedMedia">
                    <img
                      src={item.thumbSrc}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="csRelatedBody">
                    <span className="csRelatedService">
                      {item.serviceName}
                    </span>
                    <h3>{item.name}</h3>
                    <p>{item.headline}</p>
                    <span className="csRelatedCta">Read case study</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 15. High-Converting CTA (Obsidian) */}
      <section className="csClose">
        <Watermark />
        <h2 data-reveal>
          {spec.closeLine1}
          <br />
          {spec.closeLine2}
          <span>?</span>
        </h2>
        <div className="csCloseActions" data-reveal>
          <a
            className="csPrimaryBtn"
            href={`/contact?service=${spec.serviceSlug}`}
          >
            {spec.ctaLabel}
          </a>
        </div>
      </section>
    </main>
  );
}
