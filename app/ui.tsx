"use client";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Pause,
  Play,
  LayoutGrid,
} from "lucide-react";
import { Guide, type Entry } from "./guide";
import { pillars, services, url } from "./data";
import { HERO_VIDEO_URL, cloudinaryPoster, optimizeVideoUrl } from "./media";
import "./mega-menu.css";
export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className="logo" href="/" aria-label="Nobizara home">
      <img
        alt="Nobizara"
        width="170"
        height="38"
        src={inverse ? "/brand/nobizara-white.svg" : "/brand/nobizara.svg"}
      />
    </a>
  );
}
export function Header({ entries }: { entries: Entry[] }) {
  const path = usePathname();
  const overFilm =
    path === "/" ||
    path === "/blog" ||
    path.startsWith("/services/") ||
    path.startsWith("/work/");
  const [menu, set] = useState(false),
    [hidden, hide] = useState(false),
    [scrolled, shade] = useState(false),
    [drop, toggle] = useState(false),
    [activePillar, setActivePillar] = useState(0),
    [mobilePillar, setMobilePillar] = useState<number>(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isDesktopNav = () =>
    typeof window !== "undefined" && window.innerWidth > 760;

  const openMega = () => {
    if (!isDesktopNav()) return;
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    toggle(true);
  };

  const scheduleCloseMega = () => {
    if (!isDesktopNav()) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      toggle(false);
    }, 140);
  };

  const closeAll = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    toggle(false);
    set(false);
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const campaign = new URLSearchParams();
    for (const k of [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ]) {
      const val = params.get(k);
      if (val) campaign.set(k, val.slice(0, 100));
    }
    try {
      if (campaign.size)
        sessionStorage.setItem("campaign", location.pathname + "?" + campaign);
    } catch {}
    function outside(e: PointerEvent) {
      if (!(e.target as Element).closest("header")) {
        toggle(false);
        set(false);
      }
    }
    document.addEventListener("pointerdown", outside);
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        toggle(false);
        set(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        dialog.current?.showModal();
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, []);

  useEffect(() => {
    toggle(false);
    set(false);
    hide(false);
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, [path]);

  useEffect(() => {
    const obs = new IntersectionObserver((items) =>
      items.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add("seen");
          obs.unobserve(x.target);
        }
      }),
    );
    document.querySelectorAll("main section:not(#who-we-are)").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add("wait");
        obs.observe(el);
      }
    });
    return () => {
      obs.disconnect();
      document
        .querySelectorAll("main section.wait")
        .forEach((e) => e.classList.remove("wait"));
    };
  }, [path]);

  useEffect(() => {
    let last = Math.max(0, window.scrollY);
    shade(last > 30);
    function scroll() {
      const y = Math.max(0, window.scrollY);
      shade(y > 30);
      if (y <= 30 || y <= last - 4) hide(false);
      else if (y > 80 && y >= last + 9) hide(true);
      else return;
      last = y;
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  const currentPillar = pillars[activePillar] || pillars[0];
  const currentSubs = services.filter((s) => s.i === currentPillar.i);

  return (
    <>
      {drop && (
        <div
          className="megaScrim"
          aria-hidden="true"
          onClick={closeAll}
        />
      )}
      <header
        className={overFilm ? "over-film" : undefined}
        data-mega-open={drop ? "true" : undefined}
        data-away={hidden && !menu && !drop}
        data-scrolled={scrolled}
        onFocus={() => hide(false)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") scheduleCloseMega();
        }}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) {
            closeAll();
          }
        }}
      >
        <div className="wrap bar">
          <Logo inverse={overFilm && (!drop || scrolled)} />
          <nav className={menu ? "active" : ""}>
            <button
              type="button"
              className="servicesTrigger"
              aria-expanded={drop}
              aria-controls="services-mega-menu"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") openMega();
              }}
              onClick={() => toggle((d) => !d)}
            >
              Services <ChevronDown size={15} />
            </button>
            {drop && (
              <div className="mobileServices" aria-label="Services menu">
                {pillars.map((p) => {
                  const isOpen = mobilePillar === p.i;
                  const subs = services.filter((s) => s.i === p.i);
                  return (
                    <div className="mobilePillarGroup" key={p.slug}>
                      <button
                        type="button"
                        className="mobilePillarBtn"
                        aria-expanded={isOpen}
                        onClick={() => setMobilePillar(isOpen ? -1 : p.i)}
                      >
                        <span>{p.name}</span>
                        <ChevronDown size={15} aria-hidden="true" />
                      </button>
                      {isOpen && (
                        <div className="mobileSubList">
                          {subs.map((s) => (
                            <a
                              key={s.slug}
                              href={url(s)}
                              className="mobileSubItem"
                            >
                              <img
                                src={`/pillars/${s.slug}-1.webp`}
                                alt=""
                                loading="lazy"
                              />
                              <span>{s.name}</span>
                            </a>
                          ))}
                          <a href={url(p)} className="mobilePillarOverview">
                            {p.name} overview
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
                <a href="/services" className="mobileAllServices">
                  <LayoutGrid size={17} aria-hidden="true" />
                  <span>All services</span>
                </a>
              </div>
            )}
            <a href="/work">Work</a>
            <a href="/about">About</a>
            <a href="/blog">Insights</a>
          </nav>
          <div className="buttons">
            <button
              aria-label="Search services"
              onClick={() => {
                dialog.current?.showModal();
                closeAll();
              }}
            >
              <Search size={21} />
            </button>
            <a className="btn" href="/contact">
              Let’s talk
            </a>
            <button
              className="mobile"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => set(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {drop && (
          <div
            id="services-mega-menu"
            className="megaPanel"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") openMega();
            }}
            aria-label="Services directory"
          >
            <div className="megaInner">
              <div className="megaPillars" role="tablist" aria-label="Service pillars">
                {pillars.map((p) => {
                  const active = p.i === activePillar;
                  return (
                    <a
                      key={p.slug}
                      href={url(p)}
                      role="tab"
                      aria-selected={active}
                      className={
                        active ? "megaPillarTab is-active" : "megaPillarTab"
                      }
                      onMouseEnter={() => setActivePillar(p.i)}
                      onFocus={() => setActivePillar(p.i)}
                    >
                      <span className="megaPillarNum">0{p.i + 1}</span>
                      <span>{p.name}</span>
                    </a>
                  );
                })}
              </div>

              <div className="megaBody">
                <a
                  href={url(currentPillar)}
                  className="megaFeature"
                >
                  <img
                    src={`/nav/${currentPillar.slug}.webp?v=2`}
                    alt={currentPillar.name}
                    decoding="async"
                  />
                  <span className="megaFeatureTitle">{currentPillar.name}</span>
                </a>

                <div className="megaSubs">
                  {currentSubs.map((s) => (
                    <a
                      key={s.slug}
                      href={url(s)}
                      className="megaSubLink"
                    >
                      <span className="megaSubThumb">
                        <img
                          src={`/pillars/${s.slug}-1.webp`}
                          alt=""
                          decoding="async"
                        />
                      </span>
                      <span className="megaSubTitle">{s.name}</span>
                    </a>
                  ))}
                  <a href="/services" className="megaAllTile">
                    <span className="megaAllBadge" aria-hidden="true">
                      <LayoutGrid size={22} strokeWidth={2.1} />
                    </span>
                    <span className="megaSubTitle">All services</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
      <Guide entries={entries} dialog={dialog} />
    </>
  );
}
export function FilmHero() {
  const control = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const film = video.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let manual = false;
    let attachTimer = 0;
    const attach = () => {
      if (!film.src) {
        film.src = optimizeVideoUrl(
          HERO_VIDEO_URL,
          window.innerWidth <= 760 ? 720 : 1280,
        );
      }
    };
    const sync = () => {
      if (document.hidden || !visible || (!manual && motion.matches) || stopped) {
        film.pause();
      } else {
        attach();
        film.play().catch(() => {});
      }
    };
    let visible = true,
      stopped = false;
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        if (!attachTimer && !film.src && !motion.matches) {
          attachTimer = window.setTimeout(sync, 160);
        } else {
          sync();
        }
      } else {
        film.pause();
      }
    });
    const click = () => {
      manual = true;
      stopped = !film.paused;
      sync();
    };
    const button = control.current!;
    button.addEventListener("click", click);
    observer.observe(film);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      window.clearTimeout(attachTimer);
      observer.disconnect();
      button.removeEventListener("click", click);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div className="film">
      <video
        aria-hidden="true"
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        poster={cloudinaryPoster(HERO_VIDEO_URL, 0, 960)}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={(e) => {
          const v = e.currentTarget;
          if (v.src && v.src !== HERO_VIDEO_URL) {
            v.src = HERO_VIDEO_URL;
            v.play().catch(() => {});
          } else {
            setFailed(true);
          }
        }}
      />
      <div className="billboard">
        <div className="film-copy">
          <h1>
            <span>
              The Winning{" "}
              <strong>
                Creative AI
                <svg
                  viewBox="0 0 250 98"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    pathLength="1"
                    d="M78 8 C-28 19 -17 91 112 92 C264 94 297 4 136 6 Q80 6 45 22"
                  />
                </svg>
              </strong>
            </span>{" "}
            <span>agency designed to move</span>{" "}
            <span>your business forward.</span>
          </h1>
        </div>
        <a href="/contact" className="connect">
          <span>Let’s connect</span>
        </a>
      </div>
      <button
        ref={control}
        hidden={failed}
        className="film-control"
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? <Pause size={17} /> : <Play size={17} />}
      </button>
    </div>
  );
}
export function Lab({ initial = 0 }: { initial?: number }) {
  const [i, set] = useState(initial),
    [pick, choose] = useState(0);
  const demos = [
    [
      "Website",
      "Which visitor just arrived?",
      ["Procurement lead", "Returning buyer", "First-time visitor"],
      [
        "Compare specifications → Request a quote",
        "Find past orders → Reorder",
        "See a product demo → Choose a plan",
      ],
    ],
    [
      "Custom AI",
      "Try a sample inbox request",
      ["“Send the price list”", "“Refund this order”", "“I need a quote”"],
      [
        "Retrieve approved catalogue → Draft a reply",
        "Flag a financial request → Human review",
        "Extract project details → Assign a sales rep",
      ],
    ],
    [
      "Marketing",
      "Which campaign should grow?",
      ["Search · ₦100k spend", "Social · ₦100k spend"],
      [
        "20 leads × 50% qualified = ₦10k per qualified lead",
        "40 leads × 10% qualified = ₦25k per qualified lead",
      ],
    ],
  ] as const;
  const [label, question, choices, answers] = demos[i];
  return (
    <div className="lab">
      <div className="tabs">
        {demos.map(([n], k) => (
          <button
            key={n}
            aria-pressed={i === k}
            onClick={() => {
              set(k);
              choose(0);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <h3>{question}</h3>
      <div className="tabs">
        {choices.map((c, k) => (
          <button key={c} aria-pressed={pick === k} onClick={() => choose(k)}>
            {c}
          </button>
        ))}
      </div>
      <output aria-live="polite">{answers[pick]}</output>
      <a href={url(services[[10, 5, 18][i]])}>
        {label} services
      </a>
    </div>
  );
}
