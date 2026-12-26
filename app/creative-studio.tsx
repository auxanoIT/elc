"use client";
import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  FilePenLine,
  FlaskConical,
  Layers,
  Megaphone,
  PanelsTopLeft,
  Pause,
  Play,
  Plus,
  Rocket,
  Scissors,
  ShieldCheck,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";
import type {
  PillarConfig,
  PillarSlug,
  ProcessIcon,
} from "./pillar-content";
import { services, url } from "./data";
import { optimizeVideoUrl } from "./media";
import "./creative-studio.css";

const icons: Record<ProcessIcon, typeof FilePenLine> = {
  filePen: FilePenLine,
  panels: PanelsTopLeft,
  scissors: Scissors,
  workflow: Workflow,
  flask: FlaskConical,
  shield: ShieldCheck,
  compass: Compass,
  layers: Layers,
  rocket: Rocket,
  target: Target,
  megaphone: Megaphone,
  trending: TrendingUp,
};
function Mark() {
  return (
    <svg viewBox="-4 -3 57 54" className="studioMark" aria-hidden="true">
      {[1.13, 1.065, 1].map((scale) => (
        <path
          key={scale}
          transform={`translate(24.5 24) scale(${scale}) translate(-24.5 -24)`}
          d="M1 43 9 11Q10.5 5 17 5H22L13 43ZM17 43l8-34 6 17 5-21h12l-8 32q-1.5 6-8 6h-4l-7-17Z"
        />
      ))}
    </svg>
  );
}
// Smooth just the production sequence, leaving native page scrolling untouched.
function setupProcess(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>(".processStage")!;
  const motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 490px)");
  let frame = 0;
  let progress = 0;
  let last = 0;

  function draw(now: number) {
    frame = 0;
    const bounds = section.getBoundingClientRect();
    const distance = bounds.height - stage.offsetHeight;
    if (distance <= 0) return;
    const target = Math.max(0, Math.min(1, -bounds.top / distance));
    // Time-based damping keeps the same feel on 60 Hz and 120 Hz displays.
    const dt = last ? Math.min(50, now - last) : 16;
    last = now;
    if (bounds.bottom <= 0 || bounds.top >= innerHeight || Math.abs(target - progress) < 0.0001) {
      progress = target;
    } else {
      progress += (target - progress) * (1 - Math.exp(-dt / 145));
      queue();
    }
    stage.style.setProperty("--playhead", (progress * 100).toFixed(4) + "s");
  }
  function queue() {
    if (!frame && motion.matches) frame = requestAnimationFrame(draw);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    section.classList.toggle("processAnimated", motion.matches);
    if (motion.matches) {
      const bounds = section.getBoundingClientRect();
      progress = Math.max(0, Math.min(1, -bounds.top / (bounds.height - stage.offsetHeight)));
      draw(performance.now());
    }
  }
  refresh();
  const observer = new ResizeObserver(queue);
  observer.observe(section);
  window.addEventListener("scroll", queue, { passive: true });
  motion.addEventListener("change", refresh);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("scroll", queue);
    motion.removeEventListener("change", refresh);
    section.classList.remove("processAnimated");
  };
}
function useMotion() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const page = root.current!;
    const matrix = page.querySelector<HTMLElement>(".studioMatrix")!;
    const end = page.querySelector<HTMLElement>(".studioClose")!;
    const media = matchMedia(
      "(min-width: 901px) and (min-height: 495px) and (prefers-reduced-motion:no-preference)",
    );
    let frame = 0;
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    function paint() {
      frame = 0;
      if (!media.matches) return;
      const box = matrix.getBoundingClientRect(),
        bottom = end.getBoundingClientRect();
      const progress = clamp(-box.top / (box.height - innerHeight));
      matrix.style.setProperty("--shrink", String(progress));
      end.style.setProperty(
        "--grow",
        String(clamp((innerHeight - bottom.top) / bottom.height)),
      );
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    queue();
    const disposeProcess = setupProcess(page.querySelector<HTMLElement>(".studioProcess")!);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    media.addEventListener("change", queue);
    return () => {
      disposeProcess();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      media.removeEventListener("change", queue);
    };
  }, []);
  return root;
}

function StudioGalleryCarousel({
  gallery,
}: {
  gallery: PillarConfig["gallery"];
}) {
  const items = gallery.items;
  const count = items.length;
  const winRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);
  const [cursorDir, setCursorDir] = useState<"left" | "right" | "link">("right");

  const syncScroll = () => {
    const el = winRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
  };

  useEffect(() => {
    syncScroll();
    window.addEventListener("resize", syncScroll);
    const hideCursor = () => cursorRef.current?.removeAttribute("data-visible");
    window.addEventListener("blur", hideCursor);
    return () => {
      window.removeEventListener("resize", syncScroll);
      window.removeEventListener("blur", hideCursor);
    };
  }, []);

  const stepTrack = (dir: -1 | 1) => {
    const el = winRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.62);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      const pointer = cursorRef.current;
      if (pointer) {
        pointer.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
        pointer.dataset.visible = "";
      }
      const overCard = Boolean((e.target as Element).closest("a"));
      if (overCard) {
        setCursorDir("link");
      } else {
        const rect = e.currentTarget.getBoundingClientRect();
        const onLeft = e.clientX - rect.left < rect.width * 0.35;
        setCursorDir(onLeft && canPrev ? "left" : "right");
      }
    }
    if (!dragRef.current.active || !winRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (!dragRef.current.moved && Math.abs(dx) > 6) {
      dragRef.current.moved = true;
      setDragging(true);
    }
    if (dragRef.current.moved) {
      winRef.current.scrollLeft = dragRef.current.scrollLeft - dx;
    }
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setDragging(false);
    syncScroll();
  };

  const renderCard = (entry: PillarConfig["gallery"]["items"][number]) => (
    <a
      key={entry.href}
      href={entry.href}
      draggable={false}
      className={entry.wide ? "studioWide" : "studioTall"}
    >
      <img
        src={entry.image}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        style={entry.position ? { objectPosition: entry.position } : undefined}
      />
      <span>{entry.label}</span>
    </a>
  );

  // Exact wave peak/trough coordinates so every dot sits dead-center on the dashed path
  const waveWidth = 2400;
  const waveMid = 70;
  const waveAmp = 56;
  const segments = Math.max(4, count);
  const segW = waveWidth / segments;
  const pathParts = [`M 0 ${waveMid}`];
  const waveDots: { cx: number; cy: number }[] = [];
  for (let i = 0; i < segments; i++) {
    const x1 = i * segW;
    const x2 = x1 + segW;
    const ctrlY = i % 2 === 0 ? waveMid + waveAmp : waveMid - waveAmp;
    const dotY = i % 2 === 0 ? waveMid + waveAmp * 0.5 : waveMid - waveAmp * 0.5;
    pathParts.push(`Q ${(x1 + x2) / 2} ${ctrlY}, ${x2} ${waveMid}`);
    waveDots.push({ cx: (x1 + x2) / 2, cy: dotY });
  }
  const wavePath = pathParts.join(" ");

  return (
    <section
      className="studioGallery"
      aria-label={gallery.label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepTrack(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepTrack(-1);
        }
      }}
    >
      <h2 className="studioGalleryMobileHead">
        {gallery.heading[0]} {gallery.heading[1]}
        <span>.</span>
      </h2>
      <div
        ref={winRef}
        className={dragging ? "studioWindow dragging" : "studioWindow"}
        tabIndex={0}
        role="region"
        aria-label="Scrollable case studies gallery"
        onScroll={syncScroll}
        onPointerDown={(e) => {
          if (e.button !== 0 || e.pointerType === "touch") return;
          dragRef.current = {
            active: true,
            startX: e.clientX,
            scrollLeft: winRef.current?.scrollLeft || 0,
            moved: false,
          };
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          cursorRef.current?.removeAttribute("data-visible");
          handlePointerUp();
        }}
        onClick={(e) => {
          if (dragRef.current.moved) return;
          if ((e.target as Element).closest("a")) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const onLeft = e.clientX - rect.left < rect.width * 0.35;
          if (onLeft && canPrev) stepTrack(-1);
          else if (canNext) stepTrack(1);
        }}
        onClickCapture={(e) => {
          if (dragRef.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            dragRef.current.moved = false;
          }
        }}
      >
        <div className="studioTrack">
          <svg
            className="studioWave"
            viewBox={`0 0 ${waveWidth} 140`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={wavePath} vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="studioWaveDots" aria-hidden="true">
            {waveDots.map((dot, idx) => (
              <i
                key={idx}
                style={{
                  left: `${(dot.cx / waveWidth) * 100}%`,
                  top: `${(dot.cy / 140) * 100}%`,
                }}
              />
            ))}
          </div>
          {items[0] && renderCard(items[0])}
          <h2>
            {gallery.heading[0]}
            <br />
            {gallery.heading[1]}
            <span>.</span>
          </h2>
          {items.slice(1).map(renderCard)}
        </div>
      </div>

      <div
        className="studioGalleryCursor"
        data-dir={cursorDir}
        ref={cursorRef}
        aria-hidden="true"
      >
        <span>
          <ArrowRight size={23} />
        </span>
      </div>

      <div className="studioGalleryBar">
        <div className="studioProgressTrack" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.18, progress)})` }} />
        </div>
        <div className="studioNavBtns">
          <button
            type="button"
            aria-label="Previous case studies"
            disabled={!canPrev}
            onClick={() => stepTrack(-1)}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next case studies"
            disabled={!canNext}
            onClick={() => stepTrack(1)}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
export default function CreativeStudio({
  config,
}: {
  slug?: PillarSlug;
  config: PillarConfig;
}) {
  const root = useMotion();
  const hero = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, select] = useState(-1);
  const paused = useRef(false);
  useEffect(() => {
    const video = hero.current!;
    const optSrc = optimizeVideoUrl(config.hero.video, 1280);
    const reduce = matchMedia("(prefers-reduced-motion:reduce)");
    paused.current = reduce.matches;
    function sync() {
      if (
        paused.current ||
        document.hidden ||
        video.getBoundingClientRect().bottom < 1
      ) {
        video.pause();
      } else {
        if (!video.src) video.src = optSrc;
        video.play().catch(() => {});
      }
    }
    const observer = new IntersectionObserver(sync);
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [config.hero.video]);
  return (
    <main className="studio" ref={root}>
      <section
        className="studioHero"
        style={
          {
            "--hero-pos": config.hero.mobilePosition,
            "--hero-mobile-size": config.hero.mobileTitleSize,
          } as CSSProperties
        }
      >
        <video
          muted
          loop
          playsInline
          preload="none"
          poster={config.hero.poster}
          ref={hero}
          onTimeUpdate={(event) => {
            const v = event.currentTarget;
            if (v.duration)
              v.parentElement?.style.setProperty(
                "--elapsed",
                (100 * v.currentTime) / v.duration + "%",
              );
          }}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={(e) => {
            const v = e.currentTarget;
            if (v.src && v.src !== config.hero.video) {
              v.src = config.hero.video;
              if (!paused.current) v.play().catch(() => {});
            } else {
              setFailed(true);
            }
          }}
          aria-hidden="true"
        />
        <div>
          <h1>
            {config.hero.lines[0]}
            <br />
            {config.hero.lines[1]}
            <span>.</span>
          </h1>
          <p>{config.hero.subtitle}</p>
          <div className="studioButtons">
            <a href={config.brief}>
              {config.hero.cta}
            </a>
          </div>
        </div>
        {!failed && (
          <button
            className="studioPlayback"
            aria-label={
              playing ? "Pause background film" : "Play background film"
            }
            onClick={() => {
              const v = hero.current!;
              paused.current = !v.paused;
              if (paused.current) v.pause();
              else v.play().catch(() => {});
            }}
          >
            {playing ? <Pause /> : <Play />}
          </button>
        )}
      </section>
      <section className="studioMatrix" aria-label={config.matrixLabel}>
        <div
          className="studioBoard"
          data-active={active}
          onMouseLeave={() => select(-1)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) select(-1);
          }}
        >
          <div className="studioAxis">
            <Mark />
          </div>
          {config.panels.map((panel, i) => (
            <div
              className="studioPanel"
              key={panel.title}
              onMouseMove={() => {
                if (active !== i) select(i);
              }}
              onFocus={() => select(i)}
            >
              <div>
                <h2>
                  <button
                    aria-expanded={active === i}
                    onClick={() => select(i)}
                  >
                    {panel.title}
                  </button>
                  <span>{panel.title}</span>
                </h2>
                <div className="studioDetail">
                  <p>{panel.copy}</p>
                  {panel.links.map((serviceSlug) => {
                    const service = services.find(
                      (s) => s.slug === serviceSlug,
                    )!;
                    return (
                      <a href={url(service)} key={serviceSlug}>
                        {panel.links.length === 1
                          ? "Explore service"
                          : service.name}
                      </a>
                    );
                  })}
                </div>
              </div>
              <div className="studioStrip" aria-hidden="true">
                {panel.images.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    loading="lazy"
                    style={
                      panel.imagePosition
                        ? { objectPosition: panel.imagePosition }
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <StudioGalleryCarousel gallery={config.gallery} />
      <section
        className="studioProcess"
        id={config.process.id}
        aria-labelledby="process-heading"
      >
        <div className="processStage">
          <Mark />
          <h2 id="process-heading">
            {config.process.heading}
            <span>.</span>
          </h2>
          {config.process.steps.map((step) => {
            const Icon = icons[step.icon];
            return (
              <article key={step.name}>
                <Icon size={36} strokeWidth={1.4} aria-hidden="true" />
                <h3>{step.name}</h3>
                <p>{step.body}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section
        className="studioEditorial"
        aria-labelledby="editorial-heading"
      >
        <div className="studioEditorialLead">
          <h2 id="editorial-heading">
            {config.editorial.heading[0]}
            <br />
            {config.editorial.heading[1]}
            <span>.</span>
          </h2>
          <p className="studioEditorialIntro">{config.editorial.lead}</p>
          <div className="studioEditorialGuides">
            {config.editorial.guides.map((guide) => (
              <a key={guide.href} href={guide.href}>
                {guide.title}
              </a>
            ))}
          </div>
        </div>
        <div className="studioEditorialBody">
          {config.editorial.blocks.map((block) => (
            <article key={block.title} className="studioEditorialBlock">
              <h3>{block.title}</h3>
              {block.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              {block.points && block.points.length > 0 && (
                <ul>
                  {block.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className="studioNotes">
        <h2>
          {config.notes.heading[0]}
          <br />
          {config.notes.heading[1]}
          <span>.</span>
        </h2>
        <div>
          {config.notes.questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
          <a href={config.notes.nextHref}>{config.notes.nextLabel}</a>
        </div>
      </section>
      <section className="studioClose">
        <Mark />
        <h2>
          {config.close.heading[0]}
          <br />
          {config.close.heading[1]}
        </h2>
        <a href={config.brief}>
          {config.close.cta}
        </a>
      </section>
    </main>
  );
}

export const ServicePillar = CreativeStudio;
