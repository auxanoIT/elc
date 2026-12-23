"use client";

import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export const isTurnstileEnabled = Boolean(SITE_KEY);

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      action?: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      "timeout-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<TurnstileApi | null> | null = null;

function loadTurnstileScript(): Promise<TurnstileApi | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-cf-turnstile="true"]',
    );

    const poll = (tries = 0) => {
      if (window.turnstile) return resolve(window.turnstile);
      if (tries > 60) {
        scriptPromise = null;
        return resolve(null);
      }
      setTimeout(() => poll(tries + 1), 100);
    };

    if (existing) {
      poll();
      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.dataset.cfTurnstile = "true";
    script.onload = () => poll();
    script.onerror = () => {
      scriptPromise = null;
      resolve(null);
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export function TurnstileWidget({
  onToken,
  onExpire,
  onError,
  resetKey = 0,
  theme = "light",
  action,
}: {
  onToken: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
  resetKey?: number;
  theme?: "light" | "dark" | "auto";
  action?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const callbacksRef = useRef({ onToken, onExpire, onError });
  callbacksRef.current = { onToken, onExpire, onError };

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;

    loadTurnstileScript().then((api) => {
      if (cancelled || !api || !containerRef.current) return;
      if (widgetIdRef.current !== null) return;
      widgetIdRef.current = api.render(containerRef.current, {
        sitekey: SITE_KEY,
        theme,
        action,
        callback: (token) => callbacksRef.current.onToken(token),
        "expired-callback": () => {
          callbacksRef.current.onToken("");
          callbacksRef.current.onExpire?.();
        },
        "timeout-callback": () => {
          callbacksRef.current.onToken("");
          callbacksRef.current.onExpire?.();
        },
        "error-callback": () => {
          callbacksRef.current.onToken("");
          callbacksRef.current.onError?.();
        },
      });
    });

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {}
        widgetIdRef.current = null;
      }
    };
  }, [theme, action]);

  useEffect(() => {
    if (resetKey === 0) return;
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {}
    }
  }, [resetKey]);

  if (!SITE_KEY) return null;

  return (
    <div
      className="turnstileWrap"
      data-field="turnstile"
      tabIndex={-1}
      style={{ margin: "16px 0 4px", minHeight: "65px" }}
    >
      <div ref={containerRef} />
    </div>
  );
}
