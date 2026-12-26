"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Phone } from "lucide-react";
import { Header, Logo } from "./ui";
import { TawkWidget } from "./tawk-widget";
import type { Entry } from "./guide";

export function SiteChrome({
  entries,
  expertiseLinks,
  contactEmail,
  officeAddress,
  year,
  children,
}: {
  entries: Entry[];
  expertiseLinks: { name: string; href: string; slug: string }[];
  contactEmail?: string;
  officeAddress: string;
  year: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isStudio = Boolean(pathname?.startsWith("/studio"));

  useEffect(() => {
    if (isStudio) return;

    function onClick(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = (e.target as Element | null)?.closest(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      if (
        (anchor.target && anchor.target !== "_self") ||
        anchor.hasAttribute("download") ||
        anchor.getAttribute("rel")?.includes("external")
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        /^(mailto:|tel:|javascript:)/i.test(rawHref)
      ) {
        return;
      }

      let target: URL;
      try {
        target = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (target.origin !== window.location.origin) return;
      if (
        target.pathname === "/studio" ||
        target.pathname.startsWith("/studio/") ||
        target.pathname.startsWith("/api/")
      ) {
        return;
      }

      if (
        target.pathname === window.location.pathname &&
        target.search === window.location.search &&
        target.hash
      ) {
        return;
      }

      e.preventDefault();
      router.push(target.pathname + target.search + target.hash);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [isStudio, router]);

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <Header entries={entries} />
      {children}
      <footer className="agencyFoot">
        <div className="footGrid">
          <div>
            <Logo inverse />
            <p>
              An independent creative AI agency helping businesses move forward
              through digital products, intelligent systems and creative
              marketing.
            </p>
            <div className="footDirect">
              <a
                className="footPhone"
                href="tel:+2348160799990"
                aria-label="Call Nobizara on +234 816 079 9990"
              >
                +234 816 079 9990
              </a>
              <div className="footChannels">
                <a href="tel:+2348160799990">
                  <Phone size={14} aria-hidden="true" />
                  <span>Call</span>
                </a>
                <span className="footSep" aria-hidden="true">
                  ·
                </span>
                <a
                  href="https://wa.me/2348160799990"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
          <div>
            <strong>Explore</strong>
            <a href="/work">Our Work</a>
            <a href="/about">About Us</a>
            <a href="/#approach">Our Approach</a>
            <a href="/blog">Insights</a>
            <a href="/contact">Contact</a>
          </div>
          <div>
            <strong>Expertise</strong>
            {expertiseLinks.map((item) => (
              <a key={item.slug} href={item.href}>
                {item.name}
              </a>
            ))}
          </div>
          <div>
            <strong>Connect</strong>
            {contactEmail && <a href={"mailto:" + contactEmail}>Email</a>}
            <a href="/contact">Start a project</a>
            <small>{officeAddress}</small>
          </div>
        </div>
        <div className="bigName" aria-hidden="true">
          {"NOBIZARA".split("").map((letter, i) => (
            <span
              key={i}
              style={{
                animationRange:
                  "entry " + i * 5 + "% entry " + (55 + i * 5) + "%",
              }}
            >
              {letter}
            </span>
          ))}
        </div>
        <div className="footBase">
          © {year} Nobizara. All rights reserved.
          <a href="#top" aria-label="Back to top">
            ↑
          </a>
        </div>
      </footer>
      <TawkWidget />
    </>
  );
}
