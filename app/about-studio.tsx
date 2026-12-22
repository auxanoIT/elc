"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Plus } from "lucide-react";
import {
  aboutDisciplines,
  aboutMedia,
  aboutPrinciples,
  aboutTeam,
} from "./about-data";
import { optimizeVideoUrl } from "./media";
import "./about-studio.css";

function useInViewVideo(
  ref: React.RefObject<HTMLVideoElement | null>,
  userPaused: boolean,
  width: number,
) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || userPaused) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !document.hidden) {
            if (!video.src && video.dataset.src) {
              video.src = optimizeVideoUrl(video.dataset.src, width);
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.12 },
    );

    observer.observe(video);

    const onVisibility = () => {
      if (document.hidden) video.pause();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ref, userPaused, width]);
}

export default function AboutStudio() {
  const pageRef = useRef<HTMLElement>(null);
  const showreelRef = useRef<HTMLVideoElement>(null);
  const galleryRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const expertiseRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const ctaPrimaryRef = useRef<HTMLAnchorElement>(null);

  const [reelPaused, setReelPaused] = useState(false);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [openPrinciple, setOpenPrinciple] = useState<number>(0);
  const [activeDiscipline, setActiveDiscipline] = useState<number | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const pointerTarget = useRef({ x: 0, y: 0, curX: 0, curY: 0, visible: false });

  useInViewVideo(showreelRef, reelPaused, 1280);
  useInViewVideo(galleryRef, galleryPaused, 720);

  // Progressive scroll reveals & hero entrance (safe default: visible without JS / reduced-motion)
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

    root.classList.add("abMotion");

    // Hero masked entrance on next frame
    const raf = requestAnimationFrame(() => {
      root.classList.add("abHeroReady");
    });

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-ab-reveal]"));
    const cutoff = window.innerHeight * 0.96;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top <= cutoff) {
        el.classList.add("is-in");
      }
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 40px 0px" },
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-in")) obs.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      root.classList.remove("abMotion", "abHeroReady");
    };
  }, []);

  // Carousel button state sync
  const syncCarouselButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    syncCarouselButtons();
    window.addEventListener("resize", syncCarouselButtons);
    return () => window.removeEventListener("resize", syncCarouselButtons);
  }, []);

  const scrollLeadership = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".abLeaderCard");
    const step = card ? card.offsetWidth + 36 : el.clientWidth * 0.6;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Drag-to-scroll for leadership carousel
  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
  };

  const onTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onTrackPointerUp = () => {
    dragState.current.active = false;
    setIsDragging(false);
    syncCarouselButtons();
  };

  // Smooth cursor-following preview inside Our Expertise (only runs while active)
  useEffect(() => {
    if (activeDiscipline === null || typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    let rafId = 0;
    const tick = () => {
      const st = pointerTarget.current;
      const box = previewRef.current;
      if (box && st.visible) {
        st.curX += (st.x - st.curX) * 0.14;
        st.curY += (st.y - st.curY) * 0.14;
        box.style.transform = `translate3d(${st.curX}px, ${st.curY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeDiscipline]);

  // Load & play hovered discipline preview video only when active
  useEffect(() => {
    const vid = previewVideoRef.current;
    if (!vid) return;
    if (activeDiscipline === null) {
      vid.pause();
      return;
    }
    const item = aboutDisciplines[activeDiscipline];
    if (!item) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const optSrc = optimizeVideoUrl(item.video, 720);
    if (vid.src !== optSrc && vid.src !== item.video) {
      vid.src = optSrc;
    }
    vid.poster = item.poster;
    if (!reduced) {
      vid.play().catch(() => {});
    }
  }, [activeDiscipline]);

  const onExpertiseMove = (e: React.PointerEvent<HTMLElement>) => {
    const host = expertiseRef.current;
    if (!host || e.pointerType !== "mouse") return;
    const rect = host.getBoundingClientRect();
    const padX = 180;
    const padY = 110;
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;
    pointerTarget.current.x = Math.min(Math.max(rawX, padX), Math.max(rect.width - padX, padX));
    pointerTarget.current.y = Math.min(Math.max(rawY, padY), Math.max(rect.height - padY, padY));
    if (!pointerTarget.current.visible) {
      pointerTarget.current.curX = pointerTarget.current.x;
      pointerTarget.current.curY = pointerTarget.current.y;
      pointerTarget.current.visible = true;
    }
  };

  // Subtle magnetic button on final CTA
  const onMagneticMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const btn = ctaPrimaryRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.2;
    const y = (e.clientY - r.top - r.height / 2) * 0.25;
    btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onMagneticLeave = () => {
    const btn = ctaPrimaryRef.current;
    if (btn) btn.style.transform = "translate3d(0, 0, 0)";
  };

  const toggleShowreel = () => {
    const v = showreelRef.current;
    const nextPaused = !reelPaused;
    setReelPaused(nextPaused);
    if (!v) return;
    if (nextPaused) {
      v.pause();
    } else {
      if (!v.src && v.dataset.src) v.src = optimizeVideoUrl(v.dataset.src, 1280);
      v.play().catch(() => {});
    }
  };

  const toggleGallery = () => {
    const v = galleryRef.current;
    const nextPaused = !galleryPaused;
    setGalleryPaused(nextPaused);
    if (!v) return;
    if (nextPaused) {
      v.pause();
    } else {
      if (!v.src && v.dataset.src) v.src = optimizeVideoUrl(v.dataset.src, 720);
      v.play().catch(() => {});
    }
  };

  return (
    <main className="abPage" ref={pageRef}>
      {/* SECTION 01 — HERO */}
      <section className="abHero" aria-labelledby="ab-title">
        <div className="abWrap">
          <h1 id="ab-title" className="abHeroTitle">
            <span className="abMaskLine">
              <span className="abMaskInner">We turn ambition</span>
            </span>
            <span className="abMaskLine">
              <span className="abMaskInner abDelay2">
                into <em>movement.</em>
              </span>
            </span>
          </h1>
        </div>
      </section>

      {/* SECTION 02 — CREATIVE AGENCY SHOWREEL */}
      <section className="abShowreel" aria-label="Nobizara creative showreel">
        <div className="abWrap">
          <div className="abShowreelFrame" data-ab-reveal>
            <video
              ref={showreelRef}
              data-src={aboutMedia.showreel.src}
              poster={aboutMedia.showreel.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={aboutMedia.showreel.label}
              onError={(e) => {
                const v = e.currentTarget;
                if (v.src && v.src !== aboutMedia.showreel.src) {
                  v.src = aboutMedia.showreel.src;
                  if (!reelPaused) v.play().catch(() => {});
                }
              }}
            />
            <button
              type="button"
              className="abPlayControl"
              onClick={toggleShowreel}
              aria-label={reelPaused ? "Play showreel" : "Pause showreel"}
            >
              {reelPaused ? (
                <Play size={15} aria-hidden="true" />
              ) : (
                <Pause size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 03 — WHO WE ARE AS AN AGENCY */}
      <section className="abStatement" aria-labelledby="ab-statement-heading">
        <div className="abWrap">
          <h2
            id="ab-statement-heading"
            className="abStatementText"
            data-ab-reveal
          >
            <span className="abToneLine">
              Nobizara is a creative AI agency bringing design,
            </span>{" "}
            <span className="abToneLine">
              technology and marketing together to move businesses
            </span>{" "}
            <span className="abToneLine">forward.</span>
          </h2>

          <div className="abStatementSupport" data-ab-reveal>
            <p>
              We build enterprise websites, develop intelligent software and
              create marketing experiences that connect businesses with the
              people they want to reach.
            </p>
            <p>
              Based in Nigeria, we work with ambitious businesses ready to
              rethink how they operate, communicate and grow.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 05 — OUR LEADERSHIP */}
      {aboutTeam.length > 0 && (
        <section className="abLeadership" aria-labelledby="ab-leadership-heading">
          <div className="abWrap">
            <div className="abLeadHead" data-ab-reveal>
              <div className="abLeadCopy">
                <h2 id="ab-leadership-heading" className="abLeadIntro">
                  Different perspectives.
                  <br />A shared direction.
                </h2>
                <p className="abLeadSupport">
                  The people behind Nobizara bring together creative thinking,
                  technical expertise and a shared belief that good work starts
                  with understanding the business behind it.
                </p>
              </div>

              {aboutTeam.length > 1 && (
                <div className="abLeadNav" aria-label="Leadership carousel controls">
                  <button
                    type="button"
                    onClick={() => scrollLeadership(-1)}
                    disabled={!canScrollPrev}
                    aria-label="Previous team member"
                  >
                    <ArrowLeft size={19} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollLeadership(1)}
                    disabled={!canScrollNext}
                    aria-label="Next team member"
                  >
                    <ArrowRight size={19} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div
            ref={trackRef}
            className={isDragging ? "abLeaderTrack dragging" : "abLeaderTrack"}
            onScroll={syncCarouselButtons}
            onPointerDown={onTrackPointerDown}
            onPointerMove={onTrackPointerMove}
            onPointerUp={onTrackPointerUp}
            onPointerLeave={onTrackPointerUp}
            tabIndex={0}
            aria-label="Nobizara team roster"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") scrollLeadership(1);
              if (e.key === "ArrowLeft") scrollLeadership(-1);
            }}
          >
            {aboutTeam.map((member) => (
              <article className="abLeaderCard" key={member.id}>
                <div className="abLeaderMedia">
                  <img
                    src={member.photo}
                    alt={member.name ? `${member.name}, ${member.role}` : member.role}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                  />
                </div>
                <div className="abLeaderMeta">
                  <h3>{member.name || member.role}</h3>
                  <p>{member.name ? member.role : member.discipline}</p>
                  {member.bio && <p className="abLeaderBio">{member.bio}</p>}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="abLeaderLink"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 06 — WHO WE ARE (Split-screen on #E9E9E9) */}
      <section className="abCulture" aria-labelledby="ab-culture-heading">
        <div className="abWrap">
          <div className="abCultureGrid">
            <div className="abCultureCopy" data-ab-reveal>
              <h2 id="ab-culture-heading" className="abCultureLead">
                Curious by nature. Creative by instinct. Driven by what
                technology makes possible.
              </h2>
              <p>
                We’re designers who question how things work. Developers who
                care about how things feel. And marketers who think beyond the
                next campaign.
              </p>
              <p>
                What brings us together is a genuine interest in helping
                businesses do things better.
              </p>
              <p>
                We ask questions, challenge assumptions and explore
                possibilities until we find an approach that feels right for
                your business.
              </p>
            </div>

            <div className="abCultureMedia" data-ab-reveal>
              <div className="abSquareVideo">
                <video
                  ref={galleryRef}
                  data-src={aboutMedia.floatingGallery.src}
                  poster={aboutMedia.floatingGallery.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={aboutMedia.floatingGallery.label}
                  onError={(e) => {
                    const v = e.currentTarget;
                    if (v.src && v.src !== aboutMedia.floatingGallery.src) {
                      v.src = aboutMedia.floatingGallery.src;
                      if (!galleryPaused) v.play().catch(() => {});
                    }
                  }}
                />
                <button
                  type="button"
                  className="abPlayControl abPlayControlLight"
                  onClick={toggleGallery}
                  aria-label={
                    galleryPaused
                      ? "Play floating gallery"
                      : "Pause floating gallery"
                  }
                >
                  {galleryPaused ? (
                    <Play size={15} aria-hidden="true" />
                  ) : (
                    <Pause size={15} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — WHAT WE BELIEVE (Interactive Accordion) */}
      <section className="abBelieve" aria-labelledby="ab-believe-heading">
        <div className="abWrap">
          <div className="abBelieveHead" data-ab-reveal>
            <h2 id="ab-believe-heading">What we believe</h2>
            <p>The way we work matters just as much as what we create.</p>
          </div>

          <div className="abAccordionList" data-ab-reveal>
            {aboutPrinciples.map((item, idx) => {
              const isOpen = openPrinciple === idx;
              const panelId = `ab-principle-panel-${item.num}`;
              const btnId = `ab-principle-btn-${item.num}`;
              return (
                <div
                  className={isOpen ? "abAccRow is-open" : "abAccRow"}
                  key={item.num}
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      className="abAccTrigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenPrinciple(isOpen ? -1 : idx)}
                    >
                      <span className="abAccNum">{item.num}</span>
                      <span className="abAccTitle">{item.title}</span>
                      <span className="abAccIcon" aria-hidden="true">
                        <Plus size={22} strokeWidth={1.6} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="abAccPanel"
                  >
                    <div className="abAccPanelInner">
                      <p>{item.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 08 — OUR EXPERTISE (Cursor-following video preview) */}
      <section
        ref={expertiseRef}
        className="abExpertise"
        aria-labelledby="ab-expertise-heading"
        onPointerMove={onExpertiseMove}
        onPointerLeave={() => {
          setActiveDiscipline(null);
          pointerTarget.current.visible = false;
        }}
      >
        <div className="abWrap">
          <h2 id="ab-expertise-heading" className="abExpertiseTitle" data-ab-reveal>
            Three disciplines.
            <br />
            One direction.
          </h2>

          <div className="abDisciplineList" data-ab-reveal>
            {aboutDisciplines.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  activeDiscipline === idx ? "abDiscRow is-active" : "abDiscRow"
                }
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActiveDiscipline(idx);
                }}
                onFocus={() => setActiveDiscipline(idx)}
                onBlur={() => setActiveDiscipline(null)}
              >
                <span className="abDiscNum">{item.num}</span>
                <div className="abDiscMain">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                {/* Static preview for mobile / touch viewports */}
                <div className="abDiscMobilePreview" aria-hidden="true">
                  <img
                    src={item.poster}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Floating desktop cursor-following preview */}
        <div
          ref={previewRef}
          className={
            activeDiscipline !== null
              ? "abFloatPreview is-visible"
              : "abFloatPreview"
          }
          aria-hidden="true"
        >
          <video
            ref={previewVideoRef}
            muted
            loop
            playsInline
            preload="none"
            poster={
              activeDiscipline !== null
                ? aboutDisciplines[activeDiscipline].poster
                : aboutDisciplines[0].poster
            }
            onError={(e) => {
              const v = e.currentTarget;
              const raw =
                activeDiscipline !== null
                  ? aboutDisciplines[activeDiscipline]?.video
                  : undefined;
              if (raw && v.src && v.src !== raw) {
                v.src = raw;
                v.play().catch(() => {});
              }
            }}
          />
        </div>
      </section>

      {/* SECTION 09 — FINAL CALL TO ACTION */}
      <section className="abClose" aria-labelledby="ab-close-heading">
        <div className="abWrap">
          <div className="abCloseInner" data-ab-reveal>
            <h2 id="ab-close-heading">
              Good things happen
              <br />
              when we start talking.
            </h2>
            <p>
              Tell us what you’re working on, where you want to go or what you
              haven’t quite figured out yet. We’ll take it from there.
            </p>
            <div className="abCloseActions">
              <a
                ref={ctaPrimaryRef}
                className="abBtnPrimary"
                href="/contact"
                onPointerMove={onMagneticMove}
                onPointerLeave={onMagneticLeave}
              >
                Let’s talk
              </a>
              <a className="abBtnSecondary" href="/work">
                Explore our work
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
