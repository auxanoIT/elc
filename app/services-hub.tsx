"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Bot,
  Clapperboard,
  Code2,
  Compass,
  Cpu,
  Film,
  Filter,
  Gauge,
  Globe,
  Megaphone,
  Pause,
  PenTool,
  Play,
  Plug,
  Radar,
  Search,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { pillars, services, url } from "./data";
import { reels } from "./reels";
import { optimizeVideoUrl } from "./media";
import "./services-hub.css";

type PillarCardMeta = {
  pitch: string;
  images: [string, string, string];
  imagePosition?: string;
};

const pillarCards: Record<string, PillarCardMeta> = {
  "creative-production": {
    pitch:
      "From launch films and AI video ads to motion graphics, we turn one sharp idea into visual assets people remember across every channel.",
    images: ["/reel/5.webp", "/0.webp", "/1.webp"],
  },
  "artificial-intelligence": {
    pitch:
      "Custom AI tools, workflow automation, and human-in-the-loop agents connected to your CRM and documents to give your team time back.",
    images: ["/work/energychain.webp", "/reel/2.webp", "/reel/6.webp"],
    imagePosition: "top",
  },
  "digital-technology": {
    pitch:
      "Enterprise Next.js websites, mobile storefronts, and role-based software built around real buyer decisions and effortless team publishing.",
    images: ["/work/ist.webp", "/work/itshop-mobile.webp", "/work/ideal.webp"],
    imagePosition: "top",
  },
  "marketing-growth": {
    pitch:
      "Paid search, social campaigns, SEO & GEO, and CRM lead qualification connected end to end so media spend follows closed revenue.",
    images: [
      "/reel/1.webp",
      "/work/auxano.webp",
      "/industries/retail-ecommerce.webp",
    ],
    imagePosition: "top",
  },
};

const serviceIcons: Record<string, typeof Sparkles> = {
  "ai-video-ads": Sparkles,
  "commercial-video-production": Film,
  "motion-graphics": Clapperboard,
  "brand-storytelling": BookOpen,
  "creative-campaigns": Megaphone,
  "custom-ai-development": Cpu,
  "ai-agents": Bot,
  "ai-automation": Workflow,
  "ai-integrations": Plug,
  "ai-consulting": Compass,
  "enterprise-websites": Globe,
  "ecommerce-development": ShoppingBag,
  "custom-software": Code2,
  "mobile-applications": Smartphone,
  "ui-ux-design": PenTool,
  "google-ads-management": Search,
  "meta-ads-management": Share2,
  seo: Radar,
  "lead-generation": Filter,
  "conversion-optimisation": Gauge,
};

function LayeredMark({ className = "hubMark" }: { className?: string }) {
  return (
    <svg viewBox="-4 -3 57 54" className={className} aria-hidden="true">
      {[1.18, 1.12, 1.06, 1].map((scale, i) => (
        <path
          key={scale}
          className={"markLayer l" + i}
          transform={`translate(24.5 24) scale(${scale}) translate(-24.5 -24)`}
          d="M1 43 9 11Q10.5 5 17 5H22L13 43ZM17 43l8-34 6 17 5-21h12l-8 32q-1.5 6-8 6h-4l-7-17Z"
        />
      ))}
    </svg>
  );
}

export default function ServicesHub() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const pausedByUser = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState<number>(-1);
  const [filter, setFilter] = useState<number>(-1);
  const [dims, setDims] = useState({ top: 1360, armX: 604, armY: 310, hubTop: 380 });

  // Group pillars cleanly: 2-column cardinal pairs + optional odd trailing horizon band if > 4 pillars
  const pairCount = Math.floor(pillars.length / 2) * 2;
  const pairRows: (typeof pillars)[] = [];
  for (let i = 0; i < pairCount; i += 2) {
    pairRows.push(pillars.slice(i, i + 2));
  }
  const horizonPillar =
    pillars.length > 4 && pillars.length % 2 === 1
      ? pillars[pillars.length - 1]
      : null;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    pausedByUser.current = reduce.matches;

    function sync() {
      if (!video) return;
      if (
        pausedByUser.current ||
        document.hidden ||
        video.getBoundingClientRect().bottom < 0 ||
        video.getBoundingClientRect().top > innerHeight
      ) {
        video.pause();
      } else {
        if (!video.src) video.src = optimizeVideoUrl(reels[6], 1280);
        video.play().catch(() => {});
      }
    }

    const observer = new IntersectionObserver(sync, { threshold: 0.1 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    function measure() {
      if (!grid) return;
      const box = grid.getBoundingClientRect();
      const firstRow = grid.querySelector<HTMLElement>(".cardinalCell");
      const rowHeight = firstRow ? firstRow.getBoundingClientRect().height : 380;
      const top = Math.round(box.width);
      const armX = Math.max(60, Math.round(box.width / 2 - 76));
      const armY = Math.max(60, Math.round(rowHeight - 76));
      const hubTop = Math.round(rowHeight);
      setDims({ top, armX, armY, hubTop });
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const visibleServices =
    filter === -1 ? services : services.filter((s) => s.i === filter);

  function renderCell(p: (typeof pillars)[number], isHorizon = false) {
    const meta = pillarCards[p.slug] ?? {
      pitch: p.intro,
      images: ["/reel/5.webp", "/reel/2.webp", "/work/ist.webp"],
    };
    const isActive = active === p.i;
    return (
      <article
        key={p.slug}
        className={isHorizon ? "cardinalCell cardinalHorizon" : "cardinalCell"}
        data-active={isActive ? "true" : "false"}
        onMouseEnter={() => setActive(p.i)}
        onFocus={() => setActive(p.i)}
      >
        <div className="cardinalGridBg" aria-hidden="true" />
        <div className="cardinalContent">
          <h3>
            <a className="cardinalLink" href={url(p)}>
              {p.name}
            </a>
          </h3>
          <div className="cardinalReveal">
            <div>
              <p>{meta.pitch}</p>
              <span className="cardinalExplore" aria-hidden="true">
                Explore
              </span>
            </div>
          </div>
        </div>
        <div className="cardinalStack" aria-hidden="true">
          {meta.images.map((src) => (
            <div className="cadFrame" key={src}>
              <img
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                style={
                  meta.imagePosition
                    ? { objectPosition: meta.imagePosition }
                    : undefined
                }
              />
              <i className="cadDot tl" />
              <i className="cadDot tr" />
              <i className="cadDot bl" />
              <i className="cadDot br" />
            </div>
          ))}
        </div>
      </article>
    );
  }

  return (
    <main className="svcPage">
      {/* Part 1: Huge Inc editorial white hero through Solutions */}
      <section className="svcHero" aria-labelledby="services-hero-title">
        <div className="svcWrap">
          <h1 id="services-hero-title">
            Make it move<span>.</span>
          </h1>
          <p className="svcThesis">
            Creative production, custom AI, digital engineering, and performance
            marketing—united in one Nigerian studio built to move your business
            forward.
          </p>
        </div>
      </section>

      <section className="svcMediaSection" aria-label="Studio capability reel">
        <div className="svcWrap">
          <div className="svcMediaBox">
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              poster="/reel/6.webp"
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={(e) => {
                const v = e.currentTarget;
                if (v.src && v.src !== reels[6]) {
                  v.src = reels[6];
                  if (!pausedByUser.current) v.play().catch(() => {});
                } else {
                  setFailed(true);
                }
              }}
              aria-hidden="true"
            />
            {!failed && (
              <button
                type="button"
                className="svcMediaToggle"
                aria-label={playing ? "Pause studio reel" : "Play studio reel"}
                onClick={() => {
                  const v = videoRef.current;
                  if (!v) return;
                  pausedByUser.current = !v.paused;
                  if (pausedByUser.current) v.pause();
                  else {
                    if (!v.src) v.src = optimizeVideoUrl(reels[6], 1280);
                    v.play().catch(() => {});
                  }
                }}
              >
                {playing ? <Pause size={17} /> : <Play size={17} />}
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="svcBridge">
        <div className="svcWrap">
          <h2>
            Solutions<span>.</span>
          </h2>
        </div>
      </div>

      {/* Part 2: Salo UK dark four-cardinal crosshair matrix */}
      <section
        className="cardinalStage"
        aria-label="Service disciplines"
        data-has-active={active !== -1 ? "true" : "false"}
      >
        <div
          className="cardinalGrid"
          ref={gridRef}
          onMouseLeave={() => setActive(-1)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setActive(-1);
          }}
        >
          <div
            className="cardinalOverlay"
            aria-hidden="true"
            style={{ "--hub-top": dims.hubTop + "px" } as React.CSSProperties}
          >
            <div className="cardinalRuleTop">
              <i className="anchorNode" />
              <span className="dimTag">{dims.top}px</span>
              <i className="anchorNode" />
            </div>

            <div className="cardinalCrosshair">
              <div className="armNorth">
                <i className="anchorNode" />
                <span className="dimTag">{dims.armY}px</span>
                <i className="anchorNode" />
              </div>
              <div className="armWest">
                <i className="anchorNode" />
                <span className="dimTag">{dims.armX}px</span>
                <i className="anchorNode" />
              </div>
              <div className="cardinalHub">
                <LayeredMark />
              </div>
              <div className="armEast">
                <i className="anchorNode" />
                <span className="dimTag">{dims.armX}px</span>
                <i className="anchorNode" />
              </div>
              <div className="armSouth">
                <i className="anchorNode" />
                <span className="dimTag">{dims.armY}px</span>
                <i className="anchorNode" />
              </div>
            </div>
          </div>

          <div className="cardinalCells">
            {pairRows.flat().map((p) => renderCell(p, false))}
            {horizonPillar && renderCell(horizonPillar, true)}
          </div>
        </div>
      </section>

      {/* Part 3: Salo UK "Everything we can do for you" full 20-service nested directory */}
      <section className="capSection" aria-labelledby="capabilities-heading">
        <div className="svcWrap">
          <div className="capHead">
            <h2 id="capabilities-heading">
              Everything we can do for you<span>.</span>
            </h2>
            <div className="capFilters" role="group" aria-label="Filter by discipline">
              <button
                type="button"
                aria-pressed={filter === -1}
                onClick={() => setFilter(-1)}
              >
                All (20)
              </button>
              {pillars.map((p) => (
                <button
                  type="button"
                  key={p.slug}
                  aria-pressed={filter === p.i}
                  onClick={() => setFilter(p.i)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="capGrid">
            {visibleServices.map((s) => {
              const Icon = serviceIcons[s.slug] ?? Sparkles;
              return (
                <a className="capCard" href={url(s)} key={s.slug}>
                  <span className="capIcon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <div className="capBody">
                    <h3>
                      <span>{s.name}</span>
                    </h3>
                    <p>{s.intro}</p>
                    <span className="capPillar">{pillars[s.i].name}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part 4: Dark watermark closing CTA */}
      <section className="svcClose">
        <LayeredMark className="svcCloseMark" />
        <h2>
          What are you
          <br />
          building next<span>?</span>
        </h2>
        <a href="/contact">
          Start a project
        </a>
      </section>
    </main>
  );
}
