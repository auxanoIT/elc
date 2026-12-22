"use client";
import { useEffect, useRef } from "react";
import "./reasons.css";

function Sculpture() {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = container.current!;
    let disposed = false,
      stop: (() => void) | undefined;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        import("./rings")
          .then(({ mountRings }) => {
            if (!disposed) stop = mountRings(node);
          })
          .catch(() => {});
      },
      { rootMargin: "300px" },
    );
    watch.observe(node);
    return () => {
      disposed = true;
      watch.disconnect();
      stop?.();
    };
  }, []);
  return (
    <div className="knot" ref={container}>
      <i />
      <i />
      <i />
    </div>
  );
}
function Plan() {
  return (
    <div className="planStack">
      <i />
      <i />
      <i>
        <svg viewBox="0 0 300 210">
          <path
            d="M30 175 C85 175 69 115 130 115 S165 46 245 46"
            pathLength="1"
          />
          {[
            [30, 175],
            [80, 145],
            [130, 115],
            [186, 81],
            [245, 46],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="6" />
          ))}
          <circle cx="245" cy="46" r="24" />
          <circle cx="245" cy="46" r="39" />
        </svg>
      </i>
    </div>
  );
}
function Growth() {
  return (
    <div className="riseBars">
      {[20, 31, 45, 62, 83].map((height, i) => (
        <i
          key={height}
          style={{ height: height + "%", transitionDelay: i * 0.13 + "s" }}
        />
      ))}
      <svg viewBox="0 0 300 210" preserveAspectRatio="none">
        <path
          d="M4 157 C104 115 110 153 190 71 S250 29 288 10"
          pathLength="1"
        />
        <circle cx="288" cy="10" r="6" />
      </svg>
    </div>
  );
}
const reasons = [
  {
    title: (
      <>
        Strategy before
        <br /> execution.
      </>
    ),
    copy: "We agree on what success looks like before we design a screen or launch a campaign.",
    Art: Plan,
  },
  {
    title: (
      <>
        One team.
        <br /> More possibilities.
      </>
    ),
    copy: "Our designers, developers and marketers work together on the same customer journey.",
    Art: Sculpture,
  },
  {
    title: (
      <>
        Beyond the
        <br /> launch.
      </>
    ),
    copy: "We follow how customers use what we build and refine the steps where they lose interest.",
    Art: Growth,
  },
];
export function Reasons() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("drawn");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.22 },
    );
    section
      .current!.querySelectorAll("article")
      .forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  return (
    <section className="reasons" ref={section} id="why-nobizara">
      <div className="wrap">
        <h2>
          <small>Three reasons to</small>
          <span>Move forward</span> with Nobizara.
        </h2>
        <div className="reasonGrid">
          {reasons.map(({ title, copy, Art }) => (
            <article key={copy}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <div className="reasonArt" aria-hidden="true">
                <Art />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
