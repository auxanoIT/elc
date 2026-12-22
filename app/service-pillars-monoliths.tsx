"use client";

import { useEffect, useRef, useState } from "react";
import type { DeliverableCard } from "./sub-service-content";

export type ServicePillarsMonolithsProps = {
  serviceSlug: string;
  serviceName: string;
  deliverables: DeliverableCard[];
};

const waveBars = [
  24, 42, 30, 58, 44, 72, 38, 86, 52, 68, 34, 62,
  92, 54, 74, 40, 64, 48, 80, 36, 56, 46, 30, 22,
];

const specBars = [72, 58, 86];

export default function ServicePillarsMonoliths({
  serviceSlug,
  serviceName,
  deliverables,
}: ServicePillarsMonolithsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);

    const fallback = window.setTimeout(() => setVisible(true), 600);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      className={`subMonolithsSection${visible ? " is-visible" : ""}`}
      aria-labelledby="deliverables-heading"
    >
      <div className="subWrap">
        <div className="subCenterHead">
          <h2 id="deliverables-heading">
            Your 3 pillars for
            <br />
            {serviceName}
            <span>.</span>
          </h2>
        </div>

        <div className={`subMonolithsGrid${hovered !== null ? " has-focus" : ""}`}>
          {deliverables.slice(0, 3).map((card, idx) => {
            const isFocused = hovered === idx;
            const isResting = hovered === null && idx === 1;
            const imgSrc = card.image ?? `/pillars/${serviceSlug}-${idx + 1}.webp`;
            const imgAlt = card.imageAlt ?? card.title;
            const overlay =
              card.overlayKind ??
              (idx === 1 ? "spec" : idx === 2 ? "chip" : "none");

            return (
              <article
                key={card.title}
                className={`subMonolithCard${isFocused ? " is-focused" : ""}${
                  isResting ? " is-resting" : ""
                }`}
                tabIndex={0}
                style={{ ["--stagger" as string]: `${idx * 120}ms` }}
                onPointerMove={handlePointerMove}
                onPointerEnter={() => setHovered(idx)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(idx)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setHovered(null);
                  }
                }}
              >
                <div className="subMonolithInner">
                  <div>
                    <div className="subMonolithVignette">
                      <img
                        src={imgSrc}
                        alt={imgAlt}
                        width={480}
                        height={270}
                        loading="lazy"
                        decoding="async"
                        className="subMonolithImg"
                      />
                      <span className="subMonolithScrim" aria-hidden="true" />
                      <span className="subMonolithGhost" aria-hidden="true">
                        0{idx + 1}
                      </span>

                      {overlay === "waveform" && (
                        <div className="subMonolithWave" aria-hidden="true">
                          {waveBars.map((height, barIdx) => (
                            <span
                              key={barIdx}
                              className="subMonolithWaveBar"
                              style={{
                                height: `${height}%`,
                                animationDelay: `${(barIdx * 0.08).toFixed(2)}s`,
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {overlay === "spec" && (
                        <div className="subMonolithSpecCard" aria-hidden="true">
                          <span className="subMonolithSpecLabel">
                            {card.vignetteTag ?? "Strategy · Craft · Proof"}
                          </span>
                          <div className="subMonolithSpecBars">
                            {specBars.map((pct, barIdx) => (
                              <div className="subMonolithSpecTrack" key={barIdx}>
                                <span
                                  className="subMonolithSpecFill"
                                  style={{ ["--fill" as string]: `${pct}%` }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {overlay === "chip" && (
                        <span className="subMonolithCutChip" aria-hidden="true">
                          {card.vignetteTag ?? "16:9 · WEB CUT"}
                        </span>
                      )}
                    </div>

                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>

                  <div className="subMonolithFooter">
                    <span className="subMonolithDot" aria-hidden="true" />
                    <span>{card.artifact}</span>
                  </div>
                  <span className="subMonolithAccentBar" aria-hidden="true" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
