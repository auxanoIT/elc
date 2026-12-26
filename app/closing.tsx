"use client";
import { useEffect, useRef } from "react";
export { Industries } from "./industries";
import { closingFilms, poster } from "./closing-media";
import { optimizeVideoUrl } from "./media";
function Commercial({ index }: { index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    // Carry the final three-phone composition forward without a cut back to the close-up.
    const drift =
      index === 0
        ? video.animate(
            [
              {
                transform:
                  "translate3d(-0.7%, 1.4%, 0) rotate(-0.65deg) scale(1.055)",
              },
              {
                transform:
                  "translate3d(0.7%, -1.4%, 0) rotate(0.65deg) scale(1.055)",
              },
            ],
            {
              duration: 5100,
              iterations: Infinity,
              direction: "alternate",
              easing: "ease-in-out",
            },
          )
        : null;
    drift?.cancel();
    function sync() {
      if (media.matches || !visible || document.hidden) {
        if (media.matches) drift?.cancel();
        else if (drift?.playState === "running") drift.pause();
        video.pause();
        if (media.matches && video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }
      drift?.play();
      if (index === 0) video.defaultPlaybackRate = video.playbackRate = 0.8;
      if (!video.src) {
        const url = closingFilms[index];
        video.src = optimizeVideoUrl(url, innerWidth < 760 ? 720 : 1280);
      }
      if (!video.ended) video.play().catch(() => {});
    }
    function fallback() {
      if (video.src && video.src !== closingFilms[index]) {
        video.src = closingFilms[index];
        sync();
      }
    }
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    watch.observe(video);
    video.addEventListener("error", fallback);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      watch.disconnect();
      drift?.cancel();
      video.pause();
      media.removeEventListener("change", sync);
      video.removeEventListener("error", fallback);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [index]);
  return (
    <video
      ref={ref}
      muted
      playsInline
      preload="none"
      aria-hidden="true"
      poster={poster(closingFilms[index], 7, 1400)}
    />
  );
}

export function Trust() {
  return (
    <section className="trustFilm" id="client-trust">
      <div className="closingStage">
        <Commercial index={0} />
        <div className="trustCopy">
          <h2>
            {"Behind every business moving forward is a decision to do something differently."
              .split(" ")
              .map((word, i) => (
                <span
                  key={i}
                  style={{
                    animationRange:
                      "contain " +
                      (40 + i * 2) +
                      "% contain " +
                      (47 + i * 2) +
                      "%",
                  }}
                >
                  {word}{" "}
                </span>
              ))}
          </h2>
          <div>
            <p>
              We're proud to partner with businesses that trust us to rethink
              their digital presence, simplify their operations and create new
              opportunities for growth.
            </p>
            <a className="btn" href="#work">
              Explore our work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Invitation() {
  return (
    <section className="invitation">
      <div className="closingStage">
        <Commercial index={1} />
        <div className="inviteCopy">
          <h2>
            <span>Let's build what moves</span>{" "}
            <span>
              your business <em>forward.</em>
            </span>
          </h2>
          <div>
            <p>
              Whether you're launching something new, rethinking what's possible
              or ready to grow, we'd love to hear what you're working on.
            </p>
            <a
              className="btn"
              href="/contact"
              onPointerMove={(e) => {
                if (
                  e.pointerType !== "mouse" ||
                  matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.transform =
                  "translate(" +
                  (e.clientX - r.left - r.width / 2) * 0.065 +
                  "px," +
                  (e.clientY - r.top - r.height / 2) * 0.13 +
                  "px)";
              }}
              onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
            >
              Start a conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function StoryImage({
  src,
  time,
  imageUrl,
  alt = "",
}: {
  src?: string;
  time?: number;
  imageUrl?: string;
  alt?: string;
}) {
  return (
    <div
      className="storyImage"
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", e.clientX - box.left + "px");
        e.currentTarget.style.setProperty("--y", e.clientY - box.top + "px");
      }}
    >
      {imageUrl ? (
        <img loading="lazy" decoding="async" alt={alt} src={imageUrl} />
      ) : (
        <img
          loading="lazy"
          alt={alt}
          src={poster(src || "", time || 0, 960)}
          srcSet={[480, 800, 1200, 1600]
            .map((w) => poster(src || "", time || 0, w) + " " + w + "w")
            .join(",")}
          sizes="(max-width:760px) 88vw, 45vw"
        />
      )}
    </div>
  );
}
