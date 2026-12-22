"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { reels } from "./reels";
import { optimizeVideoUrl } from "./media";
import "./cinema.css";
import { animateCinema } from "./cinema-motion";

const chapters = [
  {
    title: "Artificial Intelligence",
    slug: "artificial-intelligence",
    cta: "Explore AI Solutions",
    copy: "We build custom AI systems that automate everyday work, connect your business tools and help your people make better decisions.",
    clips: [2],
  },
  {
    title: "Digital Products",
    slug: "digital-technology",
    cta: "Explore Digital Products",
    copy: "We design and develop enterprise websites, mobile apps and custom software that make complex tasks feel simple.",
    clips: [4, 3],
  },
  {
    title: "Creative Marketing",
    slug: "marketing-growth",
    cta: "Explore Creative Marketing",
    copy: "We combine AI-powered video production, creative campaigns and performance marketing to turn attention into qualified enquiries and sales.",
    clips: [5, 0, 1],
  },
];
const statement =
  "The way people discover, experience and choose businesses is changing. We help you stay ahead by bringing creativity, artificial intelligence and technology into the moments that matter.";
function Film({ id }: { id: number }) {
  return (
    <video
      aria-hidden="true"
      data-film={id}
      muted
      playsInline
      loop
      preload="none"
      poster={"/reel/" + id + ".webp"}
      onError={(e) => {
        const v = e.currentTarget;
        const raw = reels[id];
        if (raw && v.src && v.src !== raw) {
          v.src = raw;
          v.play().catch(() => {});
        }
      }}
    />
  );
}
function Assistant() {
  return (
    <div className="auren" aria-hidden="true">
      <div>
        <small>✦ AUREN AI</small>
        <strong>Good morning, Alex.</strong>
        <p>Here's what needs your attention today.</p>
        {[
          "12 new customer enquiries",
          "6 qualified opportunities",
          "4 meetings scheduled",
          "3 proposals awaiting review",
        ].map((line, i) => (
          <span key={line} style={{ animationDelay: 0.4 + i * 0.4 + "s" }}>
            {line}
          </span>
        ))}
        <p>I've prepared your follow-ups and organised today's meetings.</p>
        <b>Review my day</b>
      </div>
    </div>
  );
}
export function Cinema() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => animateCinema(root.current!), []);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const host = root.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = matchMedia("(max-width: 760px)");
    const visible = new Map<HTMLVideoElement, number>();
    function sync() {
      const playing = [...visible]
        .sort((a, b) => b[1] - a[1])
        .slice(
          0,
          narrow.matches
            ? host.querySelector(".chapter:last-child .filmScene[data-visible]")
              ? 3
              : 2
            : 6,
        )
        .map(([video]) => video);
      for (const video of visible.keys()) {
        if (
          paused ||
          document.hidden ||
          motion.matches ||
          !playing.includes(video)
        ) {
          video.pause();
          continue;
        }
        if (!video.src) {
          const raw = reels[Number(video.dataset.film)];
          video.src = optimizeVideoUrl(raw, narrow.matches ? 720 : 960);
        }
        if (video.paused) video.play().catch(() => {});
      }
    }
    const scenes = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute(
            "data-visible",
            entry.intersectionRatio >= 0.35,
          );
        }
        sync();
      },
      { threshold: 0.35 },
    );
    host
      .querySelectorAll(".filmScene,.sculpture")
      .forEach((scene) => scenes.observe(scene));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.intersectionRatio > 0.08)
            visible.set(video, entry.intersectionRatio);
          else {
            visible.delete(video);
            video.pause();
          }
        }
        sync();
      },
      { threshold: [0, 0.08, 0.25, 0.5, 0.75, 1] },
    );
    const videos = host.querySelectorAll("video");
    videos.forEach((v) => observer.observe(v));
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      scenes.disconnect();
      videos.forEach((v) => v.pause());
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);
  return (
    <div className="cinema" id="expertise" ref={root} data-paused={paused}>
      <div className="filmControls">
        <button
          aria-label={paused ? "Resume motion" : "Pause motion"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      <section className="mosaic">
        <div className="wallStage">
          <div className="filmGrid" aria-hidden="true">
            {[
              [1, 2],
              [6, 4],
              [0, 3],
            ].map((pair) => (
              <div key={pair[0]}>
                {pair.map((id) => (
                  <Film key={id} id={id} />
                ))}
              </div>
            ))}
          </div>
          <h2>
            {"We turn business ambition into digital experiences that move people"
              .split(" ")
              .map((word, i) => (
                <span key={word}>
                  <em>
                    {word}
                    {i === 9 && <b>.</b>}
                  </em>
                  {i === 4 ? <br /> : " "}
                </span>
              ))}
          </h2>
        </div>
      </section>
      <div className="manifest">
        <p>
          {statement.split(" ").map((word, i) => (
            <span
              key={i}
              style={{
                animationRange:
                  "cover " +
                  (12 + i * 1.55) +
                  "% cover " +
                  (25 + i * 1.55) +
                  "%",
              }}
            >
              {word}{" "}
            </span>
          ))}
        </p>
        <div aria-hidden="true" className="sculpture">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ transform: "translateZ(" + i * 1.3 + "px)" }} />
          ))}
        </div>
      </div>
      <div id="services">
        <div className="serviceStage">
          {chapters.map(({ title, slug, copy, cta, clips }, i) => (
            <section className="chapter" key={slug}>
              <div className="chapterStage">
                <div className="filmScene" aria-hidden="true">
                  {clips.map((id) => (
                    <Film key={id} id={id} />
                  ))}
                  {i === 0 && <Assistant />}
                </div>
                <div className="chapterCopy">
                  <h2>
                    {title.split(" ")[0]}
                    <br />
                    {title.split(" ")[1]}
                  </h2>
                  <p>{copy}</p>
                  <div className="serviceLinks">
                    <a href={"/services/" + slug}>
                      {cta}
                    </a>
                  </div>
                </div>
                <a
                  className="viewFilm"
                  tabIndex={-1}
                  aria-hidden="true"
                  href={"/services/" + slug}
                  onPointerMove={(e) => {
                    const box = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--x",
                      e.clientX - box.left + "px",
                    );
                    e.currentTarget.style.setProperty(
                      "--y",
                      e.clientY - box.top + "px",
                    );
                  }}
                >
                  <span>VIEW</span>
                </a>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
