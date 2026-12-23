import { Resend } from "resend";
import { mkdir, writeFile } from "node:fs/promises";
import { pages } from "../../data";
import { SITE_EMAIL } from "../../site";
import {
  buildAdminEnquiryEmail,
  buildClientConfirmationEmail,
} from "../../enquiry-emails";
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

async function verifyTurnstile(
  token: string,
  remoteIp: string,
  secret: string,
): Promise<boolean> {
  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      idempotency_key: crypto.randomUUID(),
    });
    if (remoteIp) body.set("remoteip", remoteIp);

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) return false;
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}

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

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const turnstileToken = String(
      data.get("cf-turnstile-response") || "",
    ).trim();
    if (!turnstileToken) {
      return bad(
        "Please complete the human verification check before submitting.",
        "turnstile",
      );
    }
    const remoteIp =
      r.headers.get("cf-connecting-ip") ||
      r.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "";
    const verified = await verifyTurnstile(
      turnstileToken,
      remoteIp,
      turnstileSecret,
    );
    if (!verified) {
      return Response.json(
        {
          error:
            "Human verification failed or expired. Please try the check again.",
          field: "turnstile",
        },
        { status: 403 },
      );
    }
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

  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM || `Nobizara <${SITE_EMAIL}>`;
  const to = process.env.ENQUIRY_TO || SITE_EMAIL;

  if (!key) {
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

  const dynamicItems = activeQuestions
    .filter((q) => dynamicAnswers[q.id])
    .map((q) => ({ label: q.label, value: dynamicAnswers[q.id] }));

  const adminEmail = buildAdminEnquiryEmail({
    reference,
    qualification,
    selectedServices,
    values,
    dynamicItems,
    submittedAt: brief.created,
    isQuickBrief,
  });

  const clientEmail = buildClientConfirmationEmail({
    reference,
    name: values.name,
    company: values.company,
    selectedServices,
    timeline: values.timeline,
    preference: values.preference,
    callWindow: values.callWindow || undefined,
    replyEmail: to,
  });

  const resend = new Resend(key);

  let adminTimeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const sendPromise = resend.emails.send({
      from,
      to,
      replyTo: values.email,
      subject: adminEmail.subject,
      html: adminEmail.html,
      text: adminEmail.text,
    });
    const timeoutPromise = new Promise<never>((_, reject) => {
      adminTimeoutId = setTimeout(
        () => reject(new Error("Email send timed out")),
        10000,
      );
    });
    const { error, data: result } = await Promise.race([
      sendPromise,
      timeoutPromise,
    ]);
    if (error || !result?.id) throw Error();
  } catch {
    attempts.delete(values.email);
    return Response.json(
      { error: "We could not send your brief right now. Please try again." },
      { status: 502 },
    );
  } finally {
    if (adminTimeoutId) clearTimeout(adminTimeoutId);
  }

  let confirmationSent = false;
  let clientTimeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const clientSendPromise = resend.emails.send({
      from,
      to: values.email,
      replyTo: to,
      subject: clientEmail.subject,
      html: clientEmail.html,
      text: clientEmail.text,
    });
    const clientTimeoutPromise = new Promise<never>((_, reject) => {
      clientTimeoutId = setTimeout(
        () => reject(new Error("Confirmation send timed out")),
        8000,
      );
    });
    const { error, data: result } = await Promise.race([
      clientSendPromise,
      clientTimeoutPromise,
    ]);
    confirmationSent = !error && Boolean(result?.id);
  } catch {
    confirmationSent = false;
  } finally {
    if (clientTimeoutId) clearTimeout(clientTimeoutId);
  }

  return Response.json({
    ok: true,
    local: false,
    reference,
    tier: qualification.tier,
    confirmationSent,
  });
}
