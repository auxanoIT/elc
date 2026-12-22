"use client";
import { useState, useRef, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featured } from "./featured";
import "./showcase.css";

function tilt(e: PointerEvent<HTMLSpanElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget,
    rect = el.getBoundingClientRect();
  el.style.setProperty(
    "--yaw",
    ((e.clientX - rect.left) / rect.width - 0.5) * 12 + "deg",
  );
  el.style.setProperty(
    "--pitch",
    (0.5 - (e.clientY - rect.top) / rect.height) * 10 + "deg",
  );
}
export function Showcase() {
  const [index, setIndex] = useState(0);
  const start = useRef<number[] | null>(null);
  const swiped = useRef(false);
  const active = featured[index];
  function move(delta: number) {
    setIndex((i) => (i + delta + featured.length) % featured.length);
  }
  return (
    <section className="showcase" id="work" aria-labelledby="portfolio-title">
      {featured.map((p, i) => (
        <img
          key={p.slug}
          src={"/work/" + p.slug + "-bg.webp" + (p.slug === "ist" ? "?v=2" : "")}
          alt=""
          loading="lazy"
          className="scenery"
          data-active={i === index}
        />
      ))}
      <div className="folio">
        <div className="folioIntro">
          <h2 id="portfolio-title">
            See what forward
            <br /> looks like<span>.</span>
          </h2>
          <p>
            A selection of digital experiences, intelligent products and
            creative campaigns that explore what’s possible when strategy,
            design and technology work together.
          </p>
        </div>
        <div className="folioList">
          {featured.map((p, i) => (
            <a
              key={p.slug}
              href={"/work/" + p.slug}
              data-active={index === i}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setIndex(i);
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) setIndex(i);
              }}
              onClick={(e) => {
                if (index !== i) {
                  e.preventDefault();
                  setIndex(i);
                }
              }}
            >
              <img
                src={"/work/" + p.slug + "-bg.webp" + (p.slug === "ist" ? "?v=2" : "")}
                alt=""
                loading="lazy"
              />
              <span>{p.name}</span>
            </a>
          ))}
        </div>
        <a
          className="devices"
          data-project={active.slug}
          href={"/work/" + active.slug}
          aria-label={"View case study for " + active.name}
          style={{ viewTransitionName: "project-" + active.slug }}
          onPointerDown={() => {
            swiped.current = false;
          }}
          onTouchStart={(e) => {
            swiped.current = false;
            start.current = [e.touches[0].clientX, e.touches[0].clientY];
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const t = e.changedTouches[0],
              dx = t.clientX - start.current[0];
            if (
              Math.abs(dx) >
              Math.max(40, Math.abs(t.clientY - start.current[1]))
            ) {
              swiped.current = true;
              move(dx < 0 ? 1 : -1);
            }
            start.current = null;
          }}
          onClick={(e) => {
            if (swiped.current && e.detail) {
              e.preventDefault();
              swiped.current = false;
            }
          }}
        >
          {["computer", "handset"].map((device) => (
            <span key={device} className={device} onPointerMove={tilt}>
              <span className="chassis">
                <span className="display">
                  {featured.map((p, i) => (
                    <img
                      alt=""
                      loading="lazy"
                      key={p.slug}
                      data-active={i === index}
                      src={
                        "/work/" +
                        p.slug +
                        (device === "computer" ? "" : "-mobile") +
                        ".webp"
                      }
                    />
                  ))}
                </span>
                {device === "computer" && <span className="deck" />}
              </span>
            </span>
          ))}
        </a>
        <div className="folioBottom">
          <a href="/work">
            Explore All Work
          </a>
          <div>
            <span aria-live="polite">
              <span className="projectName">{active.name}</span>0{index + 1}{" "}
              <b>/</b> 04
            </span>
            <button aria-label="Previous project" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next project" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
