"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Lock,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { budgets, timing } from "./brief";
import { Clients } from "./clients";
import { url } from "./data";
import type { Post } from "./editorial";
import ServiceExploreBroadsheet from "./service-explore-broadsheet";
import ServicePillarsMonoliths from "./service-pillars-monoliths";
import type { PillarVisualConfig, SubServiceExtra } from "./sub-service-content";
import { TurnstileWidget, isTurnstileEnabled } from "./turnstile";
import "./sub-service-studio.css";

type PillarInfo = {
  i: number;
  slug: string;
  name: string;
  intro: string;
};

type SubServiceInfo = {
  i: number;
  slug: string;
  name: string;
  line: string;
  intro: string;
  offer: string[];
  q: string;
  a: string;
  detail: string;
};

export default function SubServiceStudio({
  pillar,
  sub,
  related,
  relatedPosts,
  visual,
  extra,
  faqs,
}: {
  pillar: PillarInfo;
  sub: SubServiceInfo;
  related: SubServiceInfo[];
  relatedPosts: Post[];
  visual: PillarVisualConfig;
  extra?: SubServiceExtra;
  faqs: [string, string][];
}) {
  const [formState, setFormState] = useState<"" | "sending" | "sent" | "local" | "error">("");
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  return (
    <main className="subPage">
      {/* 1. Centered Appetiser-style Dark Hero + Glowing Conic CTA + 4-Frame Showcase Fan */}
      <section className="subHero" aria-labelledby="sub-hero-heading">
        <div className="subWrap subHeroInner">
          <nav aria-label="Breadcrumb" className="subCrumbs">
            <a href="/services">Services</a>
            <span aria-hidden="true">/</span>
            <a href={url(pillar)}>{pillar.name}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{sub.name}</span>
          </nav>

          <h1 id="sub-hero-heading">
            {sub.name}
            <span>.</span>
          </h1>
          <p className="subLead">{sub.line}</p>
          <p className="subIntro">{sub.intro}</p>

          <div className="subHeroActions">
            <a className="subGlowBtn" href="#project-brief">
              <span>{extra?.ctaLabel ?? "Start your brief"}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Moving Client Logos Marquee (shared with homepage) */}
      <div className="subTrustBand">
        <Clients />
      </div>

      {/* 3. Sculpted Kinetic Monoliths (3-Pillar Deliverables Staircase) */}
      <ServicePillarsMonoliths
        serviceSlug={sub.slug}
        serviceName={sub.name}
        deliverables={
          extra?.deliverables ??
          sub.offer.slice(0, 3).map((item, idx) => ({
            title: item,
            body: sub.detail,
            artifact: `Deliverable 0${idx + 1}`,
            image: `/pillars/${sub.slug}-${idx + 1}.webp`,
            imageAlt: item,
          }))
        }
      />

      {/* 4. Rapid Delivery & Direct Collaboration */}
      <section className="subProcess" aria-labelledby="delivery-heading">
        <div className="subWrap">
          <div className="subCenterHead">
            <h2 id="delivery-heading">
              How we deliver<span>.</span>
            </h2>
          </div>

          <div className="subProcessGrid">
            {visual.process.map((step) => (
              <article key={step.step} className="subProcessCard">
                <span>{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>

          <div className="subGuarantees">
            <span>Weekly tangible progress</span>
            <span>Direct access to builders</span>
            <span>Full documentation &amp; handover</span>
          </div>
        </div>
      </section>

      {/* 6. Light-Mode Conversion Finale: FAQs, Sibling Links & Inline Brief Card */}
      <section className="subLightZone">
        <div className="subWrap">
          <div className="subFaqBlock">
            <div className="subCenterHead dark">
              <h2>
                Before we begin<span>.</span>
              </h2>
            </div>

            <div className="subFaqCard">
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    <span>{q}</span>
                    <Plus size={20} aria-hidden="true" />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>

          <ServiceExploreBroadsheet
            pillar={pillar}
            related={related}
            relatedPosts={relatedPosts}
          />

          <div className="subContactBlock" id="project-brief">
            <div className="subCenterHead dark">
              <h2>
                Let’s talk about
                <br />
                your project<span>.</span>
              </h2>
              <p className="subContactLead">
                Share the outcome you need. We’ll review your current setup and
                send back a clear scope, timeline, and budget range.
              </p>
            </div>

            <div className="subFormCard">
              {formState === "sent" || formState === "local" ? (
                <div className="subFormSuccess" role="status">
                  <h3>Thank you.</h3>
                  <p>
                    {formState === "sent"
                      ? "Your brief has been submitted. Our team will review it and follow up by email."
                      : "Preview mode: your brief was saved locally on this machine."}
                  </p>
                  <a href="/services">Explore all services</a>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    if (!form.reportValidity()) return;
                    if (isTurnstileEnabled && !turnstileToken) {
                      setErrorMsg(
                        "Please complete the human verification check before submitting.",
                      );
                      setFormState("error");
                      return;
                    }
                    setFormState("sending");
                    setErrorMsg("");
                    const d = new FormData(form);
                    d.set("quickBrief", "1");
                    d.set("services", JSON.stringify([sub.slug]));
                    d.set("preference", "Email");
                    if (turnstileToken) {
                      d.set("cf-turnstile-response", turnstileToken);
                    }
                    let source = document.referrer
                      ? new URL(document.referrer).pathname
                      : location.pathname;
                    try {
                      source = sessionStorage.getItem("campaign") || source;
                    } catch {}
                    d.set("source", source);
                    try {
                      const res = await fetch("/api/enquiry", {
                        method: "POST",
                        body: d,
                      });
                      const json = await res.json().catch(() => ({}));
                      if (!res.ok) {
                        setErrorMsg(json?.error || "");
                        throw Error();
                      }
                      setFormState(json.local ? "local" : "sent");
                    } catch {
                      if (turnstileToken || isTurnstileEnabled) {
                        setTurnstileToken("");
                        setTurnstileReset((n) => n + 1);
                      }
                      setFormState("error");
                    }
                  }}
                >
                  <input name="fax" hidden autoComplete="off" tabIndex={-1} />
                  <div className="subFormGrid">
                    <label>
                      Your name*
                      <input name="name" required maxLength={250} placeholder="Adaeze Okafor" />
                    </label>
                    <label>
                      Company*
                      <input name="company" required maxLength={250} placeholder="Company or brand" />
                    </label>
                    <label>
                      Work email*
                      <input type="email" name="email" required maxLength={250} placeholder="you@company.com" />
                    </label>
                    <label>
                      Country or region*
                      <input name="country" required defaultValue="Nigeria" maxLength={250} />
                    </label>
                    <label className="full">
                      Audience &amp; market*
                      <input
                        name="audience"
                        required
                        maxLength={300}
                        placeholder="e.g. B2B procurement teams in Lagos, online shoppers across West Africa"
                      />
                    </label>
                    <label className="full">
                      What would success look like?*
                      <textarea
                        name="goals"
                        required
                        minLength={8}
                        maxLength={3000}
                        placeholder={`Tell us what you want ${sub.name.toLowerCase()} to change, your current tools, and key launch dates.`}
                      />
                    </label>
                    <label>
                      Estimated budget
                      <select name="budget" defaultValue={budgets[0]}>
                        {budgets.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Target timeline
                      <select name="timeline" defaultValue={timing[0]}>
                        {timing.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="subConsent">
                    <input type="checkbox" required name="consent" />
                    <span>
                      I agree to Nobizara using these details to review and
                      respond to my enquiry.
                    </span>
                  </label>

                  <TurnstileWidget
                    theme="light"
                    action="quick_brief"
                    resetKey={turnstileReset}
                    onToken={(token) => {
                      setTurnstileToken(token);
                      if (token && formState === "error") {
                        setFormState("");
                        setErrorMsg("");
                      }
                    }}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => {
                      setTurnstileToken("");
                      setErrorMsg(
                        "Verification check could not load. Please refresh or try again.",
                      );
                    }}
                  />

                  {formState === "error" && (
                    <p className="subFormError" role="alert">
                      {errorMsg || "Could not send automatically right now."}{" "}
                      Please try again or{" "}
                      <a href={"/contact?service=" + sub.slug}>
                        open the full brief page
                      </a>
                      .
                    </p>
                  )}

                  <button
                    className="subSubmitBtn"
                    type="submit"
                    disabled={formState === "sending"}
                  >
                    {formState === "sending" ? "Sending brief…" : "Send project brief"}
                  </button>

                  <div className="subTrustRow">
                    <span>
                      <Lock size={14} aria-hidden="true" /> Confidential brief
                    </span>
                    <span>
                      <CheckCircle2 size={14} aria-hidden="true" /> Clear scope first
                    </span>
                    <span>
                      <ShieldCheck size={14} aria-hidden="true" /> Direct team reply
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
