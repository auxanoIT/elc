"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown, X } from "lucide-react";
import { sectors } from "../../sectors";
import { pages, pillars, services } from "../../data";
import { TurnstileWidget, isTurnstileEnabled } from "../../turnstile";
import {
  authorityOptions,
  budgetFundingOptions,
  budgets,
  callWindows,
  companySizes,
  getDynamicQuestionGroups,
  getDynamicQuestions,
  isFreeEmail,
  isMeaningfulGoals,
  methods,
  requiresWebsite,
  timing,
  validateEmail,
  validatePhoneWithCountryCode,
  validateWebsite,
} from "../../brief";

const STEP_LABELS = ["Services", "Scope", "Your details", "Review"] as const;

type CoreValues = {
  industry: string;
  goals: string;
  audience: string;
  setup: string;
  budget: string;
  budgetFunding: string;
  timeline: string;
  launchDriver: string;
  name: string;
  role: string;
  authority: string;
  company: string;
  companySize: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  preference: string;
  callWindow: string;
  consent: boolean;
};

export default function Brief({
  initial,
  industry,
}: {
  initial: string;
  industry?: string;
}) {
  const router = useRouter();
  const initialSelected = pages.some((p) => p.slug === initial)
    ? [initial]
    : [];
  const initialPillarIndex = pages.find((x) => x.slug === initial)?.i;

  const [selected, setSelected] = useState<string[]>(initialSelected);
  const [step, setStep] = useState<number>(0);
  const [dynamicAnswers, setDynamicAnswers] = useState<Record<string, string>>(
    {},
  );
  const [values, setValues] = useState<CoreValues>({
    industry: industry || "",
    goals: "",
    audience: "",
    setup: "",
    budget: "",
    budgetFunding: "",
    timeline: "",
    launchDriver: "",
    name: "",
    role: "",
    authority: "",
    company: "",
    companySize: "",
    email: "",
    phone: "",
    country: "",
    website: "",
    preference: "WhatsApp",
    callWindow: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const dynamicGroups = getDynamicQuestionGroups(selected);
  const activeDynamicQuestions = getDynamicQuestions(selected);
  const websiteRequired = requiresWebsite(selected, dynamicAnswers);
  const needsCallWindow =
    values.preference === "Phone call" ||
    values.preference === "Video call (Google Meet / Zoom)";
  const showWorkEmailAdvisory =
    (values.companySize === "26–100 people" ||
      values.companySize === "100+ people / Enterprise") &&
    values.email.includes("@") &&
    !validateEmail(values.email) &&
    isFreeEmail(values.email);

  const selectedNames = selected.map(
    (s) => pages.find((p) => p.slug === s)?.name || "Help me decide",
  );

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (formError) setFormError("");
  }

  function updateField<K extends keyof CoreValues>(
    key: K,
    value: CoreValues[K],
  ) {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "budget" && value !== "Need advice") {
        next.budgetFunding = "";
      }
      if (
        key === "timeline" &&
        value !== "Within a month" &&
        value !== "1–3 months"
      ) {
        next.launchDriver = "";
      }
      if (
        key === "preference" &&
        value !== "Phone call" &&
        value !== "Video call (Google Meet / Zoom)"
      ) {
        next.callWindow = "";
      }
      return next;
    });
    clearError(key);
  }

  function updateDynamic(id: string, value: string) {
    setDynamicAnswers((prev) => ({ ...prev, [id]: value }));
    clearError(id);
  }

  function toggleService(slug: string, checked: boolean) {
    setSelected((prev) => {
      if (slug === "unsure") return checked ? ["unsure"] : [];
      return checked
        ? [...prev.filter((x) => x !== "unsure" && x !== slug), slug]
        : prev.filter((x) => x !== slug);
    });
    clearError("services");
  }

  function scrollToFormTop() {
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  function focusFirstError(errMap: Record<string, string>) {
    const firstKey = Object.keys(errMap)[0];
    if (!firstKey || !formRef.current) return;
    requestAnimationFrame(() => {
      const el = formRef.current?.querySelector<HTMLElement>(
        `[data-field="${firstKey}"]`,
      );
      if (el) {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
        el.focus({ preventScroll: true });
      }
    });
  }

  function validateStep(targetStep: number): Record<string, string> {
    const next: Record<string, string> = {};

    if (targetStep === 0) {
      if (!selected.length) {
        next.services =
          "Select at least one service, or choose “Help me decide”.";
      }
    }

    if (targetStep === 1) {
      for (const q of activeDynamicQuestions) {
        const val = (dynamicAnswers[q.id] || "").trim();
        if (q.required && !val) {
          next[q.id] = `Please choose an option for “${q.label.toLowerCase()}”.`;
        } else if (
          q.type === "select" &&
          val &&
          !q.options.includes(val)
        ) {
          next[q.id] = "Choose a valid option from the list.";
        }
      }

      if (!values.industry.trim()) {
        next.industry = "Choose the industry that best fits your business.";
      }
      if (!isMeaningfulGoals(values.goals)) {
        next.goals =
          "Share a bit more detail (at least 25 characters and 4 words) on what success looks like.";
      }
      if (values.audience.trim().length < 5) {
        next.audience = "Tell us who you are trying to reach.";
      }
      if (!values.budget) {
        next.budget = "Choose an estimated budget range.";
      } else if (values.budget === "Need advice" && !values.budgetFunding) {
        next.budgetFunding = "Let us know where you are with budget approval.";
      }
      if (!values.timeline) {
        next.timeline = "Choose your target timeline.";
      }
    }

    if (targetStep === 2) {
      if (values.name.trim().length < 2) {
        next.name = "Enter your full name.";
      }
      if (values.role.trim().length < 2) {
        next.role = "Enter your role or job title.";
      }
      if (!values.authority) {
        next.authority = "Select your role in the decision-making process.";
      }
      if (values.company.trim().length < 2) {
        next.company = "Enter your company or organisation name.";
      }
      if (!values.companySize) {
        next.companySize = "Select your organisation size.";
      }
      const emailErr = validateEmail(values.email);
      if (emailErr) next.email = emailErr;

      const phoneErr = validatePhoneWithCountryCode(values.phone);
      if (phoneErr) next.phone = phoneErr;

      if (values.country.trim().length < 2) {
        next.country = "Enter your country or region.";
      }

      const webErr = validateWebsite(values.website, websiteRequired);
      if (webErr) next.website = webErr;

      if (!values.preference) {
        next.preference = "Choose your preferred contact method.";
      }
      if (needsCallWindow && !values.callWindow) {
        next.callWindow = "Choose a preferred time window (WAT).";
      }
    }

    if (targetStep === 3) {
      if (!values.consent) {
        next.consent =
          "Please confirm consent so our team can review and respond to your brief.";
      }
      if (isTurnstileEnabled && !turnstileToken) {
        next.turnstile =
          "Please complete the human verification check before sending.";
      }
    }

    return next;
  }

  function goToStep(target: number) {
    setStep(target);
    setFormError("");
    scrollToFormTop();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setFormError(
        step === 0
          ? stepErrors.services || "Please complete the required selection."
          : "Please review the highlighted fields before continuing.",
      );
      focusFirstError(stepErrors);
      return;
    }

    if (step < 3) {
      setErrors({});
      goToStep(step + 1);
      return;
    }

    // Double-check every step before sending
    const allErrors = {
      ...validateStep(0),
      ...validateStep(1),
      ...validateStep(2),
      ...validateStep(3),
    };
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setFormError("Some required details are missing. Please check your brief.");
      return;
    }

    setSubmitting(true);
    setFormError("");

    const fd = new FormData();
    fd.set("fax", honeypotRef.current?.value || "");
    fd.set("consent", values.consent ? "on" : "");
    fd.set("services", JSON.stringify(selected));
    if (turnstileToken) {
      fd.set("cf-turnstile-response", turnstileToken);
    }

    const scopedDynamic: Record<string, string> = {};
    for (const q of activeDynamicQuestions) {
      const val = (dynamicAnswers[q.id] || "").trim();
      if (val) scopedDynamic[q.id] = val;
    }
    fd.set("dynamicAnswers", JSON.stringify(scopedDynamic));

    Object.entries(values).forEach(([k, v]) => {
      if (k !== "consent") fd.set(k, String(v).trim());
    });

    let source = "direct";
    try {
      if (document.referrer) {
        source = new URL(document.referrer).pathname || "direct";
      }
      source = sessionStorage.getItem("campaign") || source;
    } catch {}
    fd.set("source", source);

    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: fd });
      const payload = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (turnstileToken || isTurnstileEnabled) {
          setTurnstileToken("");
          setTurnstileReset((n) => n + 1);
        }
        if (payload?.field) {
          setErrors({ [payload.field]: payload.error || "Please check this field." });
        }
        setFormError(
          payload?.error ||
            "Your brief could not be submitted right now. Your answers are still here — please try again.",
        );
        setSubmitting(false);
        return;
      }

      try {
        sessionStorage.setItem(
          "nobizara_brief_receipt",
          JSON.stringify({
            reference: payload.reference || "",
            local: Boolean(payload.local),
            name: values.name.trim(),
            company: values.company.trim(),
            services: selectedNames,
            budget: values.budget,
            timeline: values.timeline,
            preference: values.preference,
            callWindow: values.callWindow || "",
            email: values.email.trim(),
            phone: values.phone.trim(),
          }),
        );
      } catch {}

      router.push("/contact/thank-you");
    } catch {
      if (turnstileToken || isTurnstileEnabled) {
        setTurnstileToken("");
        setTurnstileReset((n) => n + 1);
      }
      setFormError(
        "Network error while sending your brief. Your answers are still saved here — please try again.",
      );
      setSubmitting(false);
    }
  }

  const goalsLen = values.goals.trim().length;
  const goalsReady = isMeaningfulGoals(values.goals);

  return (
    <form
      ref={formRef}
      className="briefCard"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="stepHeader">
        <span className="stepCounter">STEP 0{step + 1} / 04</span>
        <span className="stepName">{STEP_LABELS[step]}</span>
      </div>

      <div className="stepTrack" aria-label="Brief progress">
        {STEP_LABELS.map((label, idx) => {
          const isDone = idx < step;
          const isActive = idx === step;
          return (
            <button
              key={label}
              type="button"
              disabled={!isDone || submitting}
              onClick={() => isDone && goToStep(idx)}
              className={`stepNode${isDone ? " is-done" : ""}${isActive ? " is-active" : ""}`}
              aria-current={isActive ? "step" : undefined}
            >
              <span className="stepNodeBar" aria-hidden="true" />
              <span className="stepNodeLabel">{label}</span>
            </button>
          );
        })}
      </div>

      <input
        ref={honeypotRef}
        name="fax"
        hidden
        autoComplete="off"
        tabIndex={-1}
      />

      {/* STEP 1 — SERVICES */}
      {step === 0 && (
        <fieldset>
          <legend>What can we help with?</legend>
          <p className="briefIntro">
            Choose one or more services. The questions on the next step adapt to
            match your selection.
          </p>

          {selectedNames.length > 0 && (
            <div className="selectedChips" aria-label="Selected services">
              {selected.map((slug) => {
                const label =
                  pages.find((p) => p.slug === slug)?.name || "Help me decide";
                return (
                  <span key={slug} className="selectedChip">
                    <span>{label}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${label}`}
                      onClick={() => toggleService(slug, false)}
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  </span>
                );
              })}
            </div>
          )}

          <div className="pillarList">
            {pillars.map((p) => {
              const count = selected.filter(
                (s) => pages.find((x) => x.slug === s)?.i === p.i,
              ).length;
              const openDefault =
                initialPillarIndex === p.i || count > 0 || undefined;
              return (
                <details
                  key={p.slug}
                  className="pillarBox"
                  open={openDefault}
                >
                  <summary>
                    <span>{p.name}</span>
                    <span className="pillarSummaryMeta">
                      {count > 0 && <span className="pillarBadge">{count}</span>}
                      <ChevronDown className="pillarCaret" aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="pillarOptions">
                    {[p, ...services.filter((s) => s.i === p.i)].map((s) => {
                      const checked = selected.includes(s.slug);
                      return (
                        <label
                          key={s.slug}
                          className={`choiceOption${checked ? " is-checked" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) =>
                              toggleService(s.slug, e.target.checked)
                            }
                          />
                          <span>
                            {s === p ? `Full ${p.name} project` : s.name}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </div>

          <label
            className={`choiceOption unsureOption${selected.includes("unsure") ? " is-checked" : ""}`}
          >
            <input
              type="checkbox"
              checked={selected.includes("unsure")}
              onChange={(e) => toggleService("unsure", e.target.checked)}
            />
            <span>Help me decide — I want advice on the right starting point</span>
          </label>
          {errors.services && (
            <span className="fieldError" role="alert">
              {errors.services}
            </span>
          )}
        </fieldset>
      )}

      {/* STEP 2 — DYNAMIC SCOPE */}
      {step === 1 && (
        <fieldset>
          <legend>Project scope & readiness</legend>
          <p className="briefIntro">
            Tailored to{" "}
            <strong>
              {selectedNames.length === 1
                ? selectedNames[0]
                : `${selectedNames.length} selected areas`}
            </strong>
            . These specifics help us pair the right leads and give you a sharper
            first conversation.
          </p>

          {dynamicGroups.map((group) => (
            <div className="dynamicGroup" key={group.key}>
              <div className="dynamicGroupHead">
                <h3 className="dynamicGroupTitle">{group.title}</h3>
                <span className="dynamicGroupNote">Tailored questions</span>
              </div>
              <div className="fieldGrid">
                {group.questions.map((q) => (
                  <div className="fieldBlock" key={q.id}>
                    <label className="fieldLabel" htmlFor={q.id}>
                      <span>
                        {q.label}
                        {q.required && <span className="reqMark">*</span>}
                      </span>
                    </label>
                    {q.type === "select" ? (
                      <select
                        id={q.id}
                        data-field={q.id}
                        value={dynamicAnswers[q.id] || ""}
                        aria-invalid={Boolean(errors[q.id])}
                        className={errors[q.id] ? "is-invalid" : undefined}
                        onChange={(e) => updateDynamic(q.id, e.target.value)}
                      >
                        <option value="">{q.placeholder}</option>
                        {q.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={q.id}
                        data-field={q.id}
                        type="text"
                        maxLength={q.maxLength}
                        placeholder={q.placeholder}
                        value={dynamicAnswers[q.id] || ""}
                        aria-invalid={Boolean(errors[q.id])}
                        className={errors[q.id] ? "is-invalid" : undefined}
                        onChange={(e) => updateDynamic(q.id, e.target.value)}
                      />
                    )}
                    {errors[q.id] && (
                      <span className="fieldError">{errors[q.id]}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="fieldGrid">
            <div className="fieldBlock">
              <label className="fieldLabel" htmlFor="industry">
                <span>
                  Industry<span className="reqMark">*</span>
                </span>
              </label>
              <select
                id="industry"
                data-field="industry"
                value={values.industry}
                aria-invalid={Boolean(errors.industry)}
                className={errors.industry ? "is-invalid" : undefined}
                onChange={(e) => updateField("industry", e.target.value)}
              >
                <option value="">Choose an industry</option>
                {sectors.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="Technology & SaaS">Technology & SaaS</option>
                <option value="Financial Services & Fintech">
                  Financial Services & Fintech
                </option>
                <option value="E-commerce & Consumer Brands">
                  E-commerce & Consumer Brands
                </option>
                <option value="Other">Other</option>
              </select>
              {errors.industry && (
                <span className="fieldError">{errors.industry}</span>
              )}
            </div>

            <div className="fieldBlock">
              <label className="fieldLabel" htmlFor="goals">
                <span>
                  What business problem are we solving, and what would success
                  look like?<span className="reqMark">*</span>
                </span>
                <span className={`charCount${goalsReady ? " is-ready" : ""}`}>
                  {goalsLen}/3000
                </span>
              </label>
              <textarea
                id="goals"
                data-field="goals"
                maxLength={3000}
                placeholder="Share the bottleneck, target outcome, or key metric you want to move (e.g. qualified leads, faster operations, higher online conversions)."
                value={values.goals}
                aria-invalid={Boolean(errors.goals)}
                className={errors.goals ? "is-invalid" : undefined}
                onChange={(e) => updateField("goals", e.target.value)}
              />
              {errors.goals && (
                <span className="fieldError">{errors.goals}</span>
              )}
            </div>

            <div className="fieldBlock">
              <label className="fieldLabel" htmlFor="audience">
                <span>
                  Target audience & markets<span className="reqMark">*</span>
                </span>
              </label>
              <input
                id="audience"
                data-field="audience"
                type="text"
                maxLength={300}
                placeholder="e.g. Enterprise procurement teams in Lagos & Abuja, or UK consumers"
                value={values.audience}
                aria-invalid={Boolean(errors.audience)}
                className={errors.audience ? "is-invalid" : undefined}
                onChange={(e) => updateField("audience", e.target.value)}
              />
              {errors.audience && (
                <span className="fieldError">{errors.audience}</span>
              )}
            </div>

            <div className="fieldRow">
              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="budget">
                  <span>
                    Estimated budget<span className="reqMark">*</span>
                  </span>
                </label>
                <select
                  id="budget"
                  data-field="budget"
                  value={values.budget}
                  aria-invalid={Boolean(errors.budget)}
                  className={errors.budget ? "is-invalid" : undefined}
                  onChange={(e) => updateField("budget", e.target.value)}
                >
                  <option value="">Choose a budget range</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <span className="fieldError">{errors.budget}</span>
                )}
              </div>

              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="timeline">
                  <span>
                    Target timeline<span className="reqMark">*</span>
                  </span>
                </label>
                <select
                  id="timeline"
                  data-field="timeline"
                  value={values.timeline}
                  aria-invalid={Boolean(errors.timeline)}
                  className={errors.timeline ? "is-invalid" : undefined}
                  onChange={(e) => updateField("timeline", e.target.value)}
                >
                  <option value="">Choose a timeline</option>
                  {timing.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.timeline && (
                  <span className="fieldError">{errors.timeline}</span>
                )}
              </div>
            </div>

            {values.budget === "Need advice" && (
              <div className="conditionalBox fieldBlock">
                <label className="fieldLabel" htmlFor="budgetFunding">
                  <span>
                    Where are you with budget approval?
                    <span className="reqMark">*</span>
                  </span>
                </label>
                <select
                  id="budgetFunding"
                  data-field="budgetFunding"
                  value={values.budgetFunding}
                  aria-invalid={Boolean(errors.budgetFunding)}
                  className={errors.budgetFunding ? "is-invalid" : undefined}
                  onChange={(e) => updateField("budgetFunding", e.target.value)}
                >
                  <option value="">Choose an option</option>
                  {budgetFundingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.budgetFunding && (
                  <span className="fieldError">{errors.budgetFunding}</span>
                )}
              </div>
            )}

            {(values.timeline === "Within a month" ||
              values.timeline === "1–3 months") && (
              <div className="conditionalBox fieldBlock">
                <label className="fieldLabel" htmlFor="launchDriver">
                  <span>Is there a key launch date or deadline? (optional)</span>
                </label>
                <input
                  id="launchDriver"
                  data-field="launchDriver"
                  type="text"
                  maxLength={200}
                  placeholder="e.g. Product launch in Q1, investor demo, or board presentation"
                  value={values.launchDriver}
                  onChange={(e) => updateField("launchDriver", e.target.value)}
                />
              </div>
            )}

            <div className="fieldBlock">
              <label className="fieldLabel" htmlFor="setup">
                <span>
                  Current tools, links or extra context (optional)
                </span>
              </label>
              <textarea
                id="setup"
                data-field="setup"
                maxLength={1500}
                placeholder="Share anything helpful — existing stack, competitors you admire, or constraints we should know about."
                value={values.setup}
                onChange={(e) => updateField("setup", e.target.value)}
              />
            </div>
          </div>
        </fieldset>
      )}

      {/* STEP 3 — CONTACT & DECISION AUTHORITY */}
      {step === 2 && (
        <fieldset>
          <legend>How can we reach you?</legend>
          <p className="briefIntro">
            So we can verify your enquiry, assign the right lead and reach you
            quickly without back-and-forth.
          </p>

          <div className="fieldGrid">
            <div className="fieldRow">
              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="name">
                  <span>
                    Full name<span className="reqMark">*</span>
                  </span>
                </label>
                <input
                  id="name"
                  data-field="name"
                  type="text"
                  autoComplete="name"
                  maxLength={250}
                  placeholder="Your full name"
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  className={errors.name ? "is-invalid" : undefined}
                  onChange={(e) => updateField("name", e.target.value)}
                />
                {errors.name && (
                  <span className="fieldError">{errors.name}</span>
                )}
              </div>

              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="role">
                  <span>
                    Role / Job title<span className="reqMark">*</span>
                  </span>
                </label>
                <input
                  id="role"
                  data-field="role"
                  type="text"
                  autoComplete="organization-title"
                  maxLength={150}
                  placeholder="e.g. Managing Director, Head of Growth"
                  value={values.role}
                  aria-invalid={Boolean(errors.role)}
                  className={errors.role ? "is-invalid" : undefined}
                  onChange={(e) => updateField("role", e.target.value)}
                />
                {errors.role && (
                  <span className="fieldError">{errors.role}</span>
                )}
              </div>
            </div>

            <div className="fieldBlock">
              <label className="fieldLabel" htmlFor="authority">
                <span>
                  Decision-making role<span className="reqMark">*</span>
                </span>
              </label>
              <select
                id="authority"
                data-field="authority"
                value={values.authority}
                aria-invalid={Boolean(errors.authority)}
                className={errors.authority ? "is-invalid" : undefined}
                onChange={(e) => updateField("authority", e.target.value)}
              >
                <option value="">Choose your role on this project</option>
                {authorityOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.authority && (
                <span className="fieldError">{errors.authority}</span>
              )}
            </div>

            <div className="fieldRow">
              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="company">
                  <span>
                    Company or organisation<span className="reqMark">*</span>
                  </span>
                </label>
                <input
                  id="company"
                  data-field="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={250}
                  placeholder="Company name"
                  value={values.company}
                  aria-invalid={Boolean(errors.company)}
                  className={errors.company ? "is-invalid" : undefined}
                  onChange={(e) => updateField("company", e.target.value)}
                />
                {errors.company && (
                  <span className="fieldError">{errors.company}</span>
                )}
              </div>

              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="companySize">
                  <span>
                    Team size<span className="reqMark">*</span>
                  </span>
                </label>
                <select
                  id="companySize"
                  data-field="companySize"
                  value={values.companySize}
                  aria-invalid={Boolean(errors.companySize)}
                  className={errors.companySize ? "is-invalid" : undefined}
                  onChange={(e) => updateField("companySize", e.target.value)}
                >
                  <option value="">Choose team size</option>
                  {companySizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                {errors.companySize && (
                  <span className="fieldError">{errors.companySize}</span>
                )}
              </div>
            </div>

            <div className="fieldRow">
              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="email">
                  <span>
                    Email address<span className="reqMark">*</span>
                  </span>
                </label>
                <input
                  id="email"
                  data-field="email"
                  type="email"
                  autoComplete="email"
                  maxLength={250}
                  placeholder="name@company.com"
                  value={values.email}
                  aria-invalid={Boolean(errors.email)}
                  className={errors.email ? "is-invalid" : undefined}
                  onChange={(e) => updateField("email", e.target.value)}
                />
                {showWorkEmailAdvisory && (
                  <span className="fieldAdvisory">
                    Using a company email helps our team verify and prioritise
                    your enquiry faster.
                  </span>
                )}
                {errors.email && (
                  <span className="fieldError">{errors.email}</span>
                )}
              </div>

              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="phone">
                  <span>
                    Phone with country code<span className="reqMark">*</span>
                  </span>
                </label>
                <input
                  id="phone"
                  data-field="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  required
                  placeholder="+234 816 079 9990"
                  value={values.phone}
                  aria-invalid={Boolean(errors.phone)}
                  className={errors.phone ? "is-invalid" : undefined}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
                <span className="fieldHint">
                  Include the + prefix and country code so we can reach you via
                  call or WhatsApp.
                </span>
                {errors.phone && (
                  <span className="fieldError">{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="fieldRow">
              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="country">
                  <span>
                    Country or region<span className="reqMark">*</span>
                  </span>
                </label>
                <input
                  id="country"
                  data-field="country"
                  type="text"
                  autoComplete="country-name"
                  maxLength={120}
                  placeholder="e.g. Nigeria, United Kingdom, United States"
                  value={values.country}
                  aria-invalid={Boolean(errors.country)}
                  className={errors.country ? "is-invalid" : undefined}
                  onChange={(e) => updateField("country", e.target.value)}
                />
                {errors.country && (
                  <span className="fieldError">{errors.country}</span>
                )}
              </div>

              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="website">
                  <span>
                    {websiteRequired
                      ? "Current website URL"
                      : "Website or social link (optional)"}
                    {websiteRequired && <span className="reqMark">*</span>}
                  </span>
                </label>
                <input
                  id="website"
                  data-field="website"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  maxLength={250}
                  placeholder="https://company.com"
                  value={values.website}
                  aria-invalid={Boolean(errors.website)}
                  className={errors.website ? "is-invalid" : undefined}
                  onChange={(e) => updateField("website", e.target.value)}
                />
                {websiteRequired && !errors.website && (
                  <span className="fieldHint">
                    Required for redesigns, feature additions and funnel
                    optimisation reviews.
                  </span>
                )}
                {errors.website && (
                  <span className="fieldError">{errors.website}</span>
                )}
              </div>
            </div>

            <div className="fieldRow">
              <div className="fieldBlock">
                <label className="fieldLabel" htmlFor="preference">
                  <span>
                    Preferred contact<span className="reqMark">*</span>
                  </span>
                </label>
                <select
                  id="preference"
                  data-field="preference"
                  value={values.preference}
                  aria-invalid={Boolean(errors.preference)}
                  className={errors.preference ? "is-invalid" : undefined}
                  onChange={(e) => updateField("preference", e.target.value)}
                >
                  {methods.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                {errors.preference && (
                  <span className="fieldError">{errors.preference}</span>
                )}
              </div>

              {needsCallWindow && (
                <div className="fieldBlock">
                  <label className="fieldLabel" htmlFor="callWindow">
                    <span>
                      Preferred time window (WAT)
                      <span className="reqMark">*</span>
                    </span>
                  </label>
                  <select
                    id="callWindow"
                    data-field="callWindow"
                    value={values.callWindow}
                    aria-invalid={Boolean(errors.callWindow)}
                    className={errors.callWindow ? "is-invalid" : undefined}
                    onChange={(e) => updateField("callWindow", e.target.value)}
                  >
                    <option value="">Choose a time window</option>
                    {callWindows.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                  {errors.callWindow && (
                    <span className="fieldError">{errors.callWindow}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </fieldset>
      )}

      {/* STEP 4 — REVIEW */}
      {step === 3 && (
        <fieldset>
          <legend>Review your brief</legend>
          <p className="briefIntro">
            Confirm everything looks accurate before sending. Our team reviews
            every submission directly.
          </p>

          <div className="reviewSection">
            <div className="reviewHead">
              <h3>Selected services</h3>
              <button
                type="button"
                className="reviewEditBtn"
                onClick={() => goToStep(0)}
              >
                Edit
              </button>
            </div>
            <dl className="reviewList">
              <div className="reviewRow">
                <dt>Services</dt>
                <dd>{selectedNames.join(", ")}</dd>
              </div>
            </dl>
          </div>

          <div className="reviewSection">
            <div className="reviewHead">
              <h3>Scope & readiness</h3>
              <button
                type="button"
                className="reviewEditBtn"
                onClick={() => goToStep(1)}
              >
                Edit
              </button>
            </div>
            <dl className="reviewList">
              {activeDynamicQuestions.map((q) => {
                const ans = (dynamicAnswers[q.id] || "").trim();
                if (!ans) return null;
                return (
                  <div className="reviewRow" key={q.id}>
                    <dt>{q.label}</dt>
                    <dd>{ans}</dd>
                  </div>
                );
              })}
              <div className="reviewRow">
                <dt>Industry</dt>
                <dd>{values.industry}</dd>
              </div>
              <div className="reviewRow">
                <dt>Goals</dt>
                <dd>{values.goals}</dd>
              </div>
              <div className="reviewRow">
                <dt>Audience & markets</dt>
                <dd>{values.audience}</dd>
              </div>
              <div className="reviewRow">
                <dt>Estimated budget</dt>
                <dd>
                  {values.budget}
                  {values.budgetFunding ? ` — ${values.budgetFunding}` : ""}
                </dd>
              </div>
              <div className="reviewRow">
                <dt>Timeline</dt>
                <dd>
                  {values.timeline}
                  {values.launchDriver ? ` (${values.launchDriver})` : ""}
                </dd>
              </div>
              {values.setup.trim() && (
                <div className="reviewRow">
                  <dt>Extra context</dt>
                  <dd>{values.setup}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="reviewSection">
            <div className="reviewHead">
              <h3>Contact & decision role</h3>
              <button
                type="button"
                className="reviewEditBtn"
                onClick={() => goToStep(2)}
              >
                Edit
              </button>
            </div>
            <dl className="reviewList">
              <div className="reviewRow">
                <dt>Name</dt>
                <dd>{values.name}</dd>
              </div>
              <div className="reviewRow">
                <dt>Role</dt>
                <dd>{values.role}</dd>
              </div>
              <div className="reviewRow">
                <dt>Decision authority</dt>
                <dd>{values.authority}</dd>
              </div>
              <div className="reviewRow">
                <dt>Organisation</dt>
                <dd>
                  {values.company} ({values.companySize})
                </dd>
              </div>
              <div className="reviewRow">
                <dt>Email</dt>
                <dd>{values.email}</dd>
              </div>
              <div className="reviewRow">
                <dt>Phone</dt>
                <dd>{values.phone}</dd>
              </div>
              <div className="reviewRow">
                <dt>Country / region</dt>
                <dd>{values.country}</dd>
              </div>
              {values.website.trim() && (
                <div className="reviewRow">
                  <dt>Website</dt>
                  <dd>{values.website}</dd>
                </div>
              )}
              <div className="reviewRow">
                <dt>Preferred contact</dt>
                <dd>
                  {values.preference}
                  {values.callWindow ? ` · ${values.callWindow}` : ""}
                </dd>
              </div>
            </dl>
          </div>

          <label className="consentCheck">
            <input
              type="checkbox"
              data-field="consent"
              checked={values.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
            />
            <span>
              I agree to Nobizara using these details to review and respond to
              my project enquiry.
            </span>
          </label>
          {errors.consent && (
            <span className="fieldError" role="alert">
              {errors.consent}
            </span>
          )}
          <TurnstileWidget
            theme="light"
            action="contact_brief"
            resetKey={turnstileReset}
            onToken={(token) => {
              setTurnstileToken(token);
              if (token) clearError("turnstile");
            }}
            onExpire={() => setTurnstileToken("")}
            onError={() => {
              setTurnstileToken("");
              setErrors((prev) => ({
                ...prev,
                turnstile:
                  "Verification check could not load. Please refresh or try again.",
              }));
            }}
          />
          {errors.turnstile && (
            <span className="fieldError" role="alert">
              {errors.turnstile}
            </span>
          )}
        </fieldset>
      )}

      {formError && (
        <p className="formAlert" role="alert">
          {formError}
        </p>
      )}

      <div className="actions">
        {step > 0 && (
          <button
            type="button"
            className="backBtn"
            disabled={submitting}
            onClick={() => goToStep(step - 1)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back</span>
          </button>
        )}
        <button
          className="btn submitBtn"
          disabled={submitting}
          type="submit"
        >
          <span>
            {step < 3
              ? "Continue"
              : submitting
                ? "Sending brief…"
                : "Send brief"}
          </span>
          {step < 3 && <ArrowRight size={17} aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
