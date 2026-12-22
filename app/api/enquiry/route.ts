import { Resend } from "resend";
import { mkdir, writeFile } from "node:fs/promises";
import { pages } from "../../data";
import {
  authorityOptions,
  budgetFundingOptions,
  budgets,
  callWindows,
  companySizes,
  fields,
  getDynamicQuestions,
  isMeaningfulGoals,
  methods,
  requiresWebsite,
  scoreQualification,
  timing,
  validateEmail,
  validatePhoneWithCountryCode,
  validateWebsite,
} from "../../brief";

const attempts = new Map<string, number>();

export async function POST(r: Request) {
  const bad = (error = "Please check your submission and try again.", field?: string) =>
    Response.json({ error, field }, { status: 400 });

  if (Number(r.headers.get("content-length")) > 50000) {
    return bad("Submission is too large.");
  }

  const data = await r.formData().catch(() => null);
  if (!data) return bad();
  if (String(data.get("fax") || "").trim()) return bad();
  if (!data.get("consent")) {
    return bad("Please confirm consent before submitting your brief.", "consent");
  }

  const isQuickBrief = String(data.get("quickBrief") || "") === "1";

  const values = Object.fromEntries(
    fields.map((k) => [k, String(data.get(k) || "").trim()]),
  ) as Record<(typeof fields)[number], string>;

  if (Object.values(values).some((v) => v.length > 3000)) {
    return bad("One or more fields exceed the allowed length.");
  }

  if (isQuickBrief) {
    if (!values.industry) values.industry = "Sub-service enquiry";
    if (!values.role) values.role = "Quick brief";
    if (!values.authority) {
      values.authority = "Evaluating & shortlisting for leadership";
    }
    if (!values.companySize) values.companySize = "6–25 people";
    if (!values.phone) values.phone = "Not provided (quick brief)";
    if (!values.preference) values.preference = "Email";
  }

  let slugs: string[];
  try {
    slugs = JSON.parse(String(data.get("services") || "[]"));
  } catch {
    return bad("Invalid service selection.", "services");
  }
  if (
    !Array.isArray(slugs) ||
    !slugs.length ||
    slugs.length > 25 ||
    !slugs.every((s) => s === "unsure" || pages.some((p) => p.slug === s))
  ) {
    return bad("Please select at least one valid service.", "services");
  }

  let dynamicRaw: Record<string, unknown> = {};
  try {
    const parsed = JSON.parse(String(data.get("dynamicAnswers") || "{}"));
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      dynamicRaw = parsed as Record<string, unknown>;
    }
  } catch {
    return bad("Invalid service-specific answers.");
  }

  const activeQuestions = isQuickBrief ? [] : getDynamicQuestions(slugs);
  const dynamicAnswers: Record<string, string> = {};
  for (const q of activeQuestions) {
    const val = String(dynamicRaw[q.id] || "").trim();
    if (q.required && !val) {
      return bad(`Please complete “${q.label}”.`, q.id);
    }
    if (q.type === "select" && val && !q.options.includes(val)) {
      return bad(`Please select a valid option for “${q.label}”.`, q.id);
    }
    if (q.type === "text" && val.length > q.maxLength) {
      return bad(`“${q.label}” is too long.`, q.id);
    }
    if (val) dynamicAnswers[q.id] = val;
  }

  if (!isQuickBrief && !values.industry) {
    return bad("Please select your industry.", "industry");
  }
  if (isQuickBrief) {
    if (values.goals.length < 8) {
      return bad("Please tell us briefly what success looks like.", "goals");
    }
  } else if (!isMeaningfulGoals(values.goals)) {
    return bad(
      "Please share a bit more detail on what success looks like (at least 25 characters and 4 words).",
      "goals",
    );
  }
  if (values.audience.length < 3 || values.audience.length > 300) {
    return bad("Please describe your target audience and markets.", "audience");
  }
  if (!(budgets as readonly string[]).includes(values.budget)) {
    return bad("Please select an estimated budget range.", "budget");
  }
  if (
    !isQuickBrief &&
    values.budget === "Need advice" &&
    !(budgetFundingOptions as readonly string[]).includes(values.budgetFunding)
  ) {
    return bad("Please tell us where you are with budget approval.", "budgetFunding");
  }
  if (!(timing as readonly string[]).includes(values.timeline)) {
    return bad("Please select your target timeline.", "timeline");
  }
  if (values.name.length < 2) {
    return bad("Please enter your full name.", "name");
  }
  if (!isQuickBrief && values.role.length < 2) {
    return bad("Please enter your role or job title.", "role");
  }
  if (
    !isQuickBrief &&
    !(authorityOptions as readonly string[]).includes(values.authority)
  ) {
    return bad("Please select your decision-making role.", "authority");
  }
  if (values.company.length < 2) {
    return bad("Please enter your company or organisation name.", "company");
  }
  if (
    !isQuickBrief &&
    !(companySizes as readonly string[]).includes(values.companySize)
  ) {
    return bad("Please select your organisation size.", "companySize");
  }
  const emailErr = validateEmail(values.email);
  if (emailErr) return bad(emailErr, "email");

  if (!isQuickBrief) {
    const phoneErr = validatePhoneWithCountryCode(values.phone);
    if (phoneErr) return bad(phoneErr, "phone");
  }

  if (values.country.length < 2) {
    return bad("Please enter your country or region.", "country");
  }

  const websiteRequired = isQuickBrief
    ? false
    : requiresWebsite(slugs, dynamicAnswers);
  const webErr = validateWebsite(values.website, websiteRequired);
  if (webErr) return bad(webErr, "website");

  if (!(methods as readonly string[]).includes(values.preference)) {
    return bad("Please choose a preferred contact method.", "preference");
  }
  const needsCallWindow =
    !isQuickBrief &&
    (values.preference === "Phone call" ||
      values.preference === "Video call (Google Meet / Zoom)");
  if (
    needsCallWindow &&
    !(callWindows as readonly string[]).includes(values.callWindow)
  ) {
    return bad("Please choose a preferred time window.", "callWindow");
  }

  const selectedServices = slugs
    .map((s) => pages.find((p) => p.slug === s)?.name || "Help me decide")
    .join(", ");

  const qualification = scoreQualification({
    budget: values.budget,
    budgetFunding: values.budgetFunding,
    timeline: values.timeline,
    authority: values.authority,
    companySize: values.companySize,
    email: values.email,
    goals: values.goals,
    website: values.website,
    dynamicAnswers,
  });

  const reference =
    "NBZ-" + crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();

  const brief = {
    reference,
    qualification,
    services: selectedServices,
    dynamicAnswers,
    ...values,
    consent: true,
    created: new Date().toISOString(),
  };

  const {
    RESEND_API_KEY: key,
    ENQUIRY_FROM: from,
    ENQUIRY_TO: to,
  } = process.env;

  if (!key || !from || !to) {
    if (
      process.env.NODE_ENV === "production" &&
      process.env.LOCAL_PREVIEW !== "1"
    ) {
      return Response.json(
        { error: "Email delivery is temporarily unavailable." },
        { status: 503 },
      );
    }
    await mkdir(".data", { recursive: true });
    await writeFile(
      ".data/" + crypto.randomUUID() + ".json",
      JSON.stringify(brief, null, 2),
      { mode: 0o600 },
    );
    return Response.json({
      ok: true,
      local: true,
      reference,
      tier: qualification.tier,
    });
  }

  const now = Date.now();
  for (const [k, expiry] of attempts) if (expiry < now) attempts.delete(k);
  if (attempts.has(values.email)) {
    return Response.json(
      { error: "A brief was just submitted from this email. Please wait a minute before trying again." },
      { status: 429 },
    );
  }
  attempts.set(values.email, now + 60000);

  const tierTag = qualification.tier.startsWith("Priority")
    ? "PRIORITY"
    : qualification.tier.startsWith("Qualified")
      ? "QUALIFIED"
      : "EXPLORATORY";

  const dynamicLines = activeQuestions
    .filter((q) => dynamicAnswers[q.id])
    .map((q) => `${q.label} — ${dynamicAnswers[q.id]}`);

  const emailLines = [
    `REFERENCE: ${reference}`,
    `LEAD SCORE: ${qualification.score}/100 (${qualification.tier})`,
    `ASSESSMENT: ${qualification.summary}`,
    `SIGNALS: ${qualification.signals.join(" · ")}`,
    "----------------------------------------",
    `Services — ${selectedServices}`,
    ...dynamicLines,
    ...fields
      .filter((k) => values[k])
      .map((k) => `${k} — ${values[k]}`),
  ];

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const sendPromise = new Resend(key).emails.send({
      from,
      to,
      replyTo: values.email,
      subject: `[${tierTag} · ${qualification.score}] ${reference} — ${values.company} · ${selectedServices.slice(0, 70)}`,
      text: emailLines.join("\n\n"),
    });
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error("Email send timed out")), 10000);
    });
    const { error, data: result } = await Promise.race([sendPromise, timeoutPromise]);
    if (error || !result?.id) throw Error();
    return Response.json({
      ok: true,
      local: false,
      reference,
      tier: qualification.tier,
    });
  } catch {
    attempts.delete(values.email);
    return Response.json(
      { error: "We could not send your brief right now. Please try again." },
      { status: 502 },
    );
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}
