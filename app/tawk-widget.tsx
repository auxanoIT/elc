"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const DEFAULT_PROPERTY_ID = "6b2bc07dfa351344424ae33d";
const DEFAULT_WIDGET_ID = "1kahefqq8";
const SESSION_KEY = "nbz_tawk_ready";

type TawkWindow = Window & {
  Tawk_API?: Record<string, unknown>;
  Tawk_LoadStart?: Date;
  __nbzTawkInjected?: boolean;
};

export function TawkWidget() {
  const pathname = usePathname();
  const isStudio = Boolean(pathname?.startsWith("/studio"));

  const propertyId =
    process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || DEFAULT_PROPERTY_ID;
  const widgetId =
    process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || DEFAULT_WIDGET_ID;

  useEffect(() => {
    if (isStudio || !propertyId || !widgetId) return;
    const win = window as TawkWindow;
    if (win.__nbzTawkInjected || document.getElementById("tawk-to-widget")) {
      return;
    }

    let loaded = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
      "mousemove",
    ];

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, load));
      if (timer) clearTimeout(timer);
    };

    const load = () => {
      if (
        loaded ||
        win.__nbzTawkInjected ||
        document.getElementById("tawk-to-widget")
      ) {
        return;
      }
      loaded = true;
      win.__nbzTawkInjected = true;
      cleanup();

      win.Tawk_API = win.Tawk_API || {};
      win.Tawk_LoadStart = new Date();

      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}

      const s = document.createElement("script");
      s.id = "tawk-to-widget";
      s.async = true;
      s.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
      s.charset = "UTF-8";
      document.head.appendChild(s);
    };

    // If Tawk was already initialized earlier in this browser tab session
    // (e.g. after a hard refresh), restore immediately without waiting 6s.
    let warmed = false;
    try {
      warmed = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}
    if (warmed) {
      load();
      return;
    }

    events.forEach((ev) =>
      window.addEventListener(ev, load, { passive: true, once: true }),
    );

    timer = setTimeout(() => {
      if ("requestIdleCallback" in window) {
        (
          window as Window & {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void;
          }
        ).requestIdleCallback(load, { timeout: 2000 });
      } else {
        load();
      }
    }, 6000);

    return cleanup;
  }, [isStudio, propertyId, widgetId]);

  return null;
}
