"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight } from "lucide-react";
import "./approach.css";

const steps = [
  [
    "Discover",
    "Understand the business.",
    "We explore your customers, market and ambitions to identify the opportunities worth pursuing.",
  ],
  [
    "Define",
    "Find the right direction.",
    "We turn our research into a clear strategy, with priorities, deliverables and measures of success.",
  ],
  [
    "Design",
    "Make the idea tangible.",
    "We develop concepts, prototypes and experiences that give you a clear picture of what's possible.",
  ],
  [
    "Develop",
    "Bring it to life.",
    "We build the technology, produce the creative and connect the systems your project needs.",
  ],
  [
    "Launch",
    "Put it into the world.",
    "We test, refine and launch your experience across its intended platforms and channels.",
  ],
  [
    "Evolve",
    "Keep moving forward.",
    "We use real-world feedback and performance data to identify what works and what could work better.",
  ],
];

function Product({ stage }: { stage: number }) {
  const [split, setSplit] = useState(50);
  return (
    <div
      className="istStudio"
      data-step={stage}
      style={
        {
          "--cut": (stage < 2 ? 100 : stage === 2 ? split : 0) + "%",
        } as CSSProperties
      }
    >
      <div className="istWindow">
        <div className="istChrome" aria-hidden="true">
          <i />
          <i />
          <i />
          <b />
        </div>
        <div className="istScreen">
          <div className="blueprint" aria-hidden="true">
            <div>
              <b>◆　Kova Treasury</b>
              <span>
                Treasury　　 Payouts　　 AI Forecast　　 Security　　 Pricing
              </span>
              <i />
            </div>
            <strong>
              Global treasury
              <br />
              engineered for
              <br />
              modern finance
            </strong>
            <small>What slows your finance team down?</small>
            <div className="wireOptions">
              <i />
              <i />
              <i />
            </div>
          </div>
          <img
            className="completeSite"
            loading="lazy"
            src="/approach/kova-desktop.webp"
            alt="Kova Treasury enterprise finance platform"
          />
          <div className="briefSheet" aria-hidden="true">
            <small>Kova　 /　 Project brief</small>
            <strong>What slows your finance team down?</strong>
            {[
              "Cross-border vendor payouts",
              "Manual invoice reconciliation",
              "Real-time cashflow forecasting",
            ].map((s, i) => (
              <span key={s} style={{ transitionDelay: i * 0.09 + "s" }}>
                {s}
              </span>
            ))}
          </div>
          {stage === 2 && (
            <>
              <div className="splitLine">
                <ChevronsLeftRight />
              </div>
              <input
                aria-label="Reveal finished website"
                aria-valuetext={100 - split + "% finished design"}
                type="range"
                min="0"
                max="100"
                value={100 - split}
                dir="rtl"
                onChange={(e) => setSplit(100 - e.target.valueAsNumber)}
              />
            </>
          )}
        </div>
      </div>
      <div className="istPhone">
        <img
          loading="lazy"
          src="/approach/kova-mobile.webp"
          alt="Kova Treasury mobile companion app"
        />
      </div>
      <div className="trendPanel" aria-hidden="true">
        Conversion · Illustration
        <svg viewBox="0 0 200 55">
          <path
            d="M0 50 Q20 50 35 35 T70 36 T115 22 T153 19 T200 3"
            pathLength="1"
          />
        </svg>
        Visit → Demo → Funded Account
      </div>
    </div>
  );
}

export function Approach() {
  const [stage, setStage] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const manual = useRef(false);
  useEffect(() => {
    const node = track.current!;
    let rafId = 0;
    function follow() {
      rafId = 0;
      if (manual.current) return;
      const distance = node.offsetHeight - node.firstElementChild!.clientHeight;
      if (distance <= 0) return;
      const progress = -node.getBoundingClientRect().top / distance;
      setStage(
        Math.max(
          0,
          Math.min(steps.length - 1, Math.floor(progress * steps.length)),
        ),
      );
    }
    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(follow);
    }
    function release() {
      manual.current = false;
    }
    follow();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", release);
    window.addEventListener("scrollend", release);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", release);
      window.removeEventListener("scrollend", release);
    };
  }, []);
  function select(i: number) {
    setStage(i);
    const node = track.current!;
    const distance = node.offsetHeight - node.firstElementChild!.clientHeight;
    if (distance > 0) {
      manual.current = true;
      window.scrollTo({
        top:
          scrollY +
          node.getBoundingClientRect().top +
          (distance * (i + 0.5)) / steps.length,
        behavior: "smooth",
      });
    }
  }
  return (
    <section className="approach wrap" id="approach">
      <h2>
        From first thought to
        <br />
        <span>finished experience.</span>
      </h2>
      <p>We start with a question. What could work better for your business?</p>
      <a href="#process" onClick={() => setStage(0)}>
        Explore Our Approach
      </a>
      <div className="processTrack" id="process" ref={track}>
        <div className="processStage">
          <Product stage={stage} />
          <div
            className="stepRail"
            role="group"
            aria-label="Project stages"
            style={{ "--progress": stage / 5 } as CSSProperties}
          >
            {steps.map(([label], i) => (
              <button
                key={label}
                aria-pressed={i === stage}
                onClick={() => select(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="stepNote" aria-live="polite">
            <div key={stage}>
              <h3>{steps[stage][1]}</h3>
              <p>{steps[stage][2]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
