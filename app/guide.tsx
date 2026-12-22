"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type RefObject,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Plus,
  ArrowUp,
  X,
  Phone,
  MessageCircle,
  Briefcase,
  Layers,
  BookOpen,
  Users,
  Compass,
  Mail,
} from "lucide-react";
import { searchGuide, type Entry } from "./guide-engine";
import "./guide.css";

export type { Entry } from "./guide-engine";

function getEntryIcon(entry: Entry) {
  if (entry.href.startsWith("https://wa.me/")) return <MessageCircle size={16} aria-hidden="true" />;
  if (entry.href.startsWith("tel:")) return <Phone size={16} aria-hidden="true" />;
  if (entry.kind === "Contact") return <Mail size={16} aria-hidden="true" />;
  if (entry.kind === "Case study") return <Briefcase size={16} aria-hidden="true" />;
  if (entry.kind === "Service" || entry.kind === "Pillar") return <Layers size={16} aria-hidden="true" />;
  if (entry.kind === "Insight") return <BookOpen size={16} aria-hidden="true" />;
  if (entry.kind === "Team") return <Users size={16} aria-hidden="true" />;
  return <Compass size={16} aria-hidden="true" />;
}

const QUICK_JUMPS = [
  { label: "All Services", href: "/services", kind: "Page" },
  { label: "Case Studies", href: "/work", kind: "Page" },
  { label: "About & Team", href: "/about", kind: "Agency" },
  { label: "WhatsApp", href: "https://wa.me/2348160799990", kind: "Contact", external: true },
  { label: "Start a project", href: "/contact", kind: "Contact" },
];

export function Guide({
  entries,
  dialog,
}: {
  entries: Entry[];
  dialog: RefObject<HTMLDialogElement | null>;
}) {
  const path = usePathname();
  const router = useRouter();
  const context = entries.find((e) => e.href === path);

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const result = useMemo(() => searchGuide(entries, query), [entries, query]);
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keep bottom circle scroll progress ring synced across routes (cached height + rAF)
  useEffect(() => {
    const el = button.current;
    if (!el) return;
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    let rafId = 0;
    function measure() {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      schedule();
    }
    function paint() {
      rafId = 0;
      el?.style.setProperty(
        "--progress",
        Math.min(1, Math.max(0, window.scrollY / maxScroll)) * 360 + "deg",
      );
    }
    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [path]);

  const related = entries
    .filter((e) => e.href === context?.related || e.related === path)
    .slice(0, 2);

  const promptSuggestions = Array.from(
    new Set([
      ...related.map((e) => e.title),
      "Enterprise websites",
      "Custom AI & agents",
      "Pricing & quotes",
      "Solar & energy projects",
    ].filter((t) => t !== context?.title)),
  ).slice(0, 4);

  const recoveryEntries = useMemo(
    () =>
      ["/services", "/work", "https://wa.me/2348160799990", "/contact"]
        .map((href) => entries.find((e) => e.href === href))
        .filter((e): e is Entry => Boolean(e)),
    [entries],
  );

  function closeDialog() {
    dialog.current?.close();
  }

  function navigateTo(
    href: string,
    external?: boolean,
    e?: MouseEvent<HTMLAnchorElement>,
  ) {
    // Let modifier clicks open new tabs natively
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) {
      closeDialog();
      return;
    }

    if (external) {
      closeDialog();
      if (!e) {
        window.open(href, "_blank", "noopener,noreferrer");
      }
      return;
    }

    if (href.startsWith("tel:") || href.startsWith("mailto:")) {
      closeDialog();
      if (!e) {
        window.location.href = href;
      }
      return;
    }

    if (e) e.preventDefault();
    closeDialog();

    const hashIdx = href.indexOf("#");
    if (hashIdx >= 0) {
      const targetPath = href.slice(0, hashIdx) || "/";
      const hash = href.slice(hashIdx + 1);
      if (path === targetPath) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      router.push(href);
      return;
    }

    router.push(href);
  }

  function applyPrompt(text: string) {
    setQuery(text);
    setSelectedIndex(0);
    input.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    const count = result.matches.length;
    if (e.key === "ArrowDown") {
      if (count === 0) return;
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % count);
    } else if (e.key === "ArrowUp") {
      if (count === 0) return;
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + count) % count);
    } else if (e.key === "Enter" && hasQuery && count > 0) {
      e.preventDefault();
      const target = result.matches[selectedIndex] || result.matches[0];
      navigateTo(target.href, target.external);
    }
  }

  return (
    <>
      <button
        type="button"
        className="guidePlus"
        ref={button}
        aria-label="Open Nobizara AI guide and search"
        aria-haspopup="dialog"
        title="Search Nobizara (Ctrl+K)"
        onClick={() => dialog.current?.showModal()}
      >
        <Plus size={27} />
      </button>

      <dialog
        ref={dialog}
        className="guide"
        aria-label="Nobizara AI Guide"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDialog();
        }}
        onClose={() => {
          setQuery("");
          setSelectedIndex(0);
        }}
      >
        <div className="guideBody">
          <div className="guideBar">
            <div className="guideBrand">
              <strong>
                nobizara<span>.</span>
              </strong>
              <span className="guideBadge">AI Guide</span>
            </div>
            <div className="guideBarRight">
              <kbd className="guideKbd">Ctrl K</kbd>
              <button
                type="button"
                aria-label="Close AI guide"
                onClick={closeDialog}
              >
                <X size={19} />
              </button>
            </div>
          </div>

          <div className="guideResults" aria-live="polite">
            {!hasQuery ? (
              <>
                <p className="guideIntro">
                  {context && path !== "/"
                    ? context.summary
                    : "Ask anything or jump straight to a service, case study, team member, or direct contact."}
                </p>

                <span className="guideSectionLabel">Quick jump</span>
                <div className="guideChips">
                  {QUICK_JUMPS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="guideChip"
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      onClick={(e) => navigateTo(item.href, item.external, e)}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                <span className="guideSectionLabel">Try asking</span>
                <div className="guidePrompts">
                  {promptSuggestions.map((prompt) => (
                    <button
                      type="button"
                      key={prompt}
                      className="guidePromptBtn"
                      onClick={() => applyPrompt(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </>
            ) : result.matches.length > 0 ? (
              <>
                {result.answer && (
                  <div className="guideAnswer">
                    <div className="guideAnswerText">
                      <span className="guideDot" aria-hidden="true" />
                      <p>{result.answer}</p>
                    </div>
                    {result.primaryAction && (
                      <a
                        href={result.primaryAction.href}
                        className="guidePrimaryBtn"
                        target={result.primaryAction.external ? "_blank" : undefined}
                        rel={
                          result.primaryAction.external
                            ? "noopener noreferrer"
                            : undefined
                        }
                        onClick={(e) =>
                          navigateTo(
                            result.primaryAction!.href,
                            result.primaryAction!.external,
                            e,
                          )
                        }
                      >
                        {result.primaryAction.actionLabel || "Go there"}
                      </a>
                    )}
                  </div>
                )}

                <span className="guideSectionLabel">
                  Top matches · click or press Enter
                </span>
                <div className="guideList" role="listbox" aria-label="Search results">
                  {result.matches.map((entry, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <a
                        key={`${entry.href}::${entry.title}`}
                        href={entry.href}
                        role="option"
                        aria-selected={isSelected}
                        className={`guideRow${isSelected ? " isSelected" : ""}`}
                        target={entry.external ? "_blank" : undefined}
                        rel={entry.external ? "noopener noreferrer" : undefined}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={(e) => navigateTo(entry.href, entry.external, e)}
                      >
                        <span className="guideRowIcon">{getEntryIcon(entry)}</span>
                        <span className="guideRowCopy">
                          <strong>{entry.title}</strong>
                          <span>{entry.summary}</span>
                        </span>
                        <small className="guideKind">{entry.kind}</small>
                      </a>
                    );
                  })}
                </div>

                {!result.matches.some((m) => m.href === "/contact") && (
                  <a
                    href="/contact"
                    className="guideFallbackLink"
                    onClick={(e) => navigateTo("/contact", false, e)}
                  >
                    Need something custom? Discuss your project
                  </a>
                )}
              </>
            ) : (
              <>
                <p className="guideIntro">
                  No exact match for that — here are the fastest ways to explore
                  or reach us:
                </p>
                <div className="guideList">
                  {recoveryEntries.map((entry) => (
                    <a
                      key={entry.href}
                      href={entry.href}
                      className="guideRow"
                      target={entry.external ? "_blank" : undefined}
                      rel={entry.external ? "noopener noreferrer" : undefined}
                      onClick={(e) => navigateTo(entry.href, entry.external, e)}
                    >
                      <span className="guideRowIcon">{getEntryIcon(entry)}</span>
                      <span className="guideRowCopy">
                        <strong>{entry.title}</strong>
                        <span>{entry.summary}</span>
                      </span>
                      <small className="guideKind">{entry.kind}</small>
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>

          <form
            className="guideForm"
            onSubmit={(e) => {
              e.preventDefault();
              if (result.matches.length > 0) {
                const target = result.matches[selectedIndex] || result.matches[0];
                navigateTo(target.href, target.external);
              }
            }}
          >
            <input
              autoFocus
              ref={input}
              aria-label="Search Nobizara"
              placeholder="Ask anything — services, work, team, pricing, WhatsApp…"
              value={query}
              maxLength={160}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            {hasQuery && (
              <button
                type="button"
                className="guideClear"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            )}
            <button
              type="submit"
              className="guideSubmit"
              aria-label="Go to top result"
              title="Go to top result"
              disabled={!hasQuery || result.matches.length === 0}
            >
              <ArrowUp size={20} />
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
