"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

type Receipt = {
  reference?: string;
  local?: boolean;
  name?: string;
  company?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  preference?: string;
  callWindow?: string;
  email?: string;
  phone?: string;
};

export default function ThankYouClient() {
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });

    try {
      const raw = sessionStorage.getItem("nobizara_brief_receipt");
      if (raw) {
        const parsed = JSON.parse(raw) as Receipt;
        if (parsed && typeof parsed === "object") setReceipt(parsed);
      }
    } catch {}

    return () => cancelAnimationFrame(raf);
  }, []);

  const firstName = receipt?.name?.trim().split(/\s+/)[0];

  return (
    <main className="wrap thankYouPage">
      <div className="thankYouCard">
        <div className="thankYouHero">
          <div className="thankYouMark" aria-hidden="true">
            <Check size={30} strokeWidth={2.5} />
          </div>
          <h1>
            {firstName ? (
              <>
                Thank you, <em>{firstName}.</em>
              </>
            ) : (
              <>
                Brief <em>received.</em>
              </>
            )}
          </h1>
          <p className="thankYouLead">
            {receipt?.company
              ? `We’ve received your project brief for ${receipt.company}. Our team is already reviewing your goals and will reach out promptly via your preferred channel.`
              : "Your project brief has been received. Our team is already reviewing your goals and will reach out promptly via your preferred channel."}
          </p>
          {(receipt?.reference || receipt?.local) && (
            <div className="thankYouMeta">
              {receipt?.reference && (
                <span className="refPill">Reference: {receipt.reference}</span>
              )}
              {receipt?.local && (
                <span className="previewNotice">
                  Local preview mode — saved to .data/ (email delivery not yet
                  connected)
                </span>
              )}
            </div>
          )}
        </div>

        {receipt && (
          <section className="thankYouSummary" aria-label="Submitted brief summary">
            <h2>Summary sent to our team</h2>
            <dl className="thankYouSummaryGrid">
              {receipt.services && receipt.services.length > 0 && (
                <div>
                  <dt>Selected services</dt>
                  <dd>{receipt.services.join(", ")}</dd>
                </div>
              )}
              {(receipt.budget || receipt.timeline) && (
                <div>
                  <dt>Budget & timeline</dt>
                  <dd>
                    {[receipt.budget, receipt.timeline]
                      .filter(Boolean)
                      .join(" · ")}
                  </dd>
                </div>
              )}
              {receipt.preference && (
                <div>
                  <dt>Next contact</dt>
                  <dd>
                    {receipt.preference}
                    {receipt.callWindow ? ` · ${receipt.callWindow}` : ""}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        )}

        <section className="thankYouNext" aria-label="What happens next">
          <article>
            <span>01</span>
            <h3>Senior review</h3>
            <p>
              Your brief is already with the relevant product, AI, engineering
              or creative leads so they can review your goals right away.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Fast, tailored response</h3>
            <p>
              We’ll reach out promptly via your chosen channel with honest fit
              guidance and clear next steps.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Focused call or proposal</h3>
            <p>
              Qualified projects move straight into a structured discovery call
              with the people leading delivery.
            </p>
          </article>
        </section>

        <div className="thankYouActions">
          <a className="btn" href="/work">
            <span>Explore our work</span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="thankYouSecondary" href="/">
            Return home
          </a>
          <a
            className="thankYouSecondary"
            href="https://wa.me/2348160799990"
            target="_blank"
            rel="noopener noreferrer"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
