"use client";
import { useRef, useState, useEffect, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { sectors } from "./sectors";
import "./industries.css";

const count = sectors.length;
const wrap = (n: number) => ((n % count) + count) % count;
const distance = (i: number, pos: number) =>
  wrap(i - pos + count / 2) - count / 2;

// Sample a continuous arc so cards can reverse even halfway through a step.
function pose(d: number) {
  const a = Math.abs(d),
    side = Math.sign(d);
  const depth = Math.min(a, 1),
    far = Math.max(0, a - 1);
  // Separate the inner edges just as the two nearest cards trade depth.
  const x =
    side * (depth * 25.6 + far * 16.5 + 1.05 * Math.sin(Math.PI * depth));
  const scale = 1 - depth * 0.18 - far * 0.17;
  return {
    transform: `translate(-50%,-50%) translateX(calc(${x} * var(--travel))) perspective(var(--lens)) rotateY(${side * (depth * 32 + far * 9)}deg) scale(${scale})`,
    zIndex: Math.round(100 - a * 24),
    opacity: Math.max(0, Math.min(1, 3 - a)),
    visibility: a >= 3 ? ("hidden" as const) : ("visible" as const),
  };
}

export function Industries() {
  const [active, setActive] = useState(2);
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const pos = useRef(2),
    goal = useRef(2),
    frame = useRef(0);
  const drag = useRef<{
    id: number;
    x: number;
    start: number;
    time: number;
    last: number;
    speed: number;
  } | null>(null);
  const moved = useRef(false);
  const item = sectors[active];
  useEffect(() => {
    const deck = stage.current!;
    const pointer = cursor.current!;
    let last = -Infinity,
      total = 0,
      direction = 0;
    function wheel(e: WheelEvent) {
      if (drag.current || e.ctrlKey || e.metaKey) return;
      const shifted = e.shiftKey && !e.deltaX;
      const dx = shifted ? e.deltaY : e.deltaX;
      if (!dx || (!shifted && Math.abs(dx) <= Math.abs(e.deltaY))) return;
      e.preventDefault();
      // Treat the decaying events from a trackpad flick as one gesture.
      const sign = Math.sign(dx);
      if (e.timeStamp - last > 145 || sign !== direction) total = 0;
      last = e.timeStamp;
      direction = sign;
      const before = total;
      total +=
        Math.abs(dx) *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? deck.clientWidth : 1);
      if (before < 30 && total >= 30) settle(goal.current + sign);
    }
    function hide() {
      pointer.removeAttribute("data-visible");
    }
    deck.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("blur", hide);
    return () => {
      cancelAnimationFrame(frame.current);
      deck.removeEventListener("wheel", wheel);
      window.removeEventListener("blur", hide);
    };
  }, []);
  function follow(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const pointer = cursor.current!;
    pointer.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
    pointer.dataset.visible = "";
  }
  function draw(value: number) {
    pos.current = value;
    const cards = stage.current!.children;
    for (let i = 0; i < count; i++) {
      const el = cards[i] as HTMLElement;
      const d = distance(i, value);
      if (Math.abs(d) < 3 || el.style.visibility !== "hidden")
        Object.assign(el.style, pose(d));
    }
    setActive(wrap(Math.round(value)));
  }
  function settle(target: number) {
    cancelAnimationFrame(frame.current);
    goal.current = target;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(target);
      return;
    }
    const start = pos.current,
      time = performance.now();
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - time) / 620));
      draw(start + (target - start) * (1 - Math.pow(1 - t, 4)));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const g = drag.current;
    if (!g || e.pointerId !== g.id) return;
    const delta = g.x - e.clientX;
    if (!moved.current && Math.abs(delta) < 6) return;
    if (!moved.current) {
      e.currentTarget.setPointerCapture(e.pointerId);
      cancelAnimationFrame(frame.current);
      moved.current = true;
    }
    const value =
      g.start +
      delta / (e.currentTarget.clientWidth * (innerWidth <= 700 ? 0.57 : 0.26));
    g.speed = (value - g.last) / Math.max(10, e.timeStamp - g.time);
    g.time = e.timeStamp;
    g.last = value;
    draw(value);
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = null;
    if (moved.current) {
      const boost =
        e.type === "pointerup" && e.timeStamp - g.time < 90
          ? Math.max(-1.4, Math.min(1.4, g.speed * 120))
          : 0;
      settle(Math.round(pos.current + boost));
    }
  }
  return (
    <section
      id="industries"
      className="industries"
      aria-labelledby="industry-title"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          settle(goal.current + (e.key === "ArrowRight" ? 1 : -1));
          if (stage.current?.contains(e.target as Node))
            stage.current.focus({ preventScroll: true });
        }
      }}
    >
      <h2 id="industry-title">
        Industries we serve<span>.</span>
      </h2>
      <div
        className="industryDeck"
        ref={stage}
        tabIndex={-1}
        role="group"
        aria-label="Browse industries with left and right arrows"
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return;
          moved.current = false;
          drag.current = {
            id: e.pointerId,
            x: e.clientX,
            start: pos.current,
            last: pos.current,
            time: e.timeStamp,
            speed: 0,
          };
        }}
        onPointerEnter={follow}
        onPointerMove={(e) => {
          follow(e);
          move(e);
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={(e) => {
          cursor.current?.removeAttribute("data-visible");
          if (!moved.current) release(e);
        }}
        onClickCapture={(e) => {
          if (moved.current && e.detail) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        {sectors.map((s, i) => (
          <a
            key={s.slug}
            href={"/contact?industry=" + encodeURIComponent(s.name)}
            draggable={false}
            className="industryCard"
            data-side={distance(i, active) < 0 ? "left" : "right"}
            style={pose(distance(i, 2))}
            tabIndex={active === i ? 0 : -1}
            aria-current={active === i ? true : undefined}
            onClick={(e) => {
              if (active !== i && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                settle(Math.round(pos.current + distance(i, pos.current)));
              }
            }}
          >
            <span
              style={{
                backgroundImage: "url(/industries/" + s.slug + ".webp)",
              }}
            />
            <strong>{s.name}</strong>
          </a>
        ))}
      </div>
      <div className="industryCursor" ref={cursor} aria-hidden="true">
        <span>
          <ArrowRight size={23} />
        </span>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p key={item.slug}>
          <span className="industrySR">{item.name}. </span>
          {item.description}
        </p>
      </div>
      <div className="industryActions">
        <button
          aria-label="Previous industry"
          onClick={() => settle(goal.current - 1)}
        >
          <ArrowLeft />
        </button>
        <a href={"/contact?industry=" + encodeURIComponent(item.name)}>
          Discuss your project
        </a>
        <button
          aria-label="Next industry"
          onClick={() => settle(goal.current + 1)}
        >
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
