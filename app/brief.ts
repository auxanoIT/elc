import { pages, pillars } from "./data";

export const fields = [
  "name",
  "role",
  "authority",
  "email",
  "company",
  "companySize",
  "website",
  "phone",
  "country",
  "goals",
  "audience",
  "industry",
  "setup",
  "budget",
  "budgetFunding",
  "timeline",
  "launchDriver",
  "preference",
  "callWindow",
  "source",
] as const;

export const budgets = [
  "Under ₦1m",
  "₦1m – ₦5m",
  "₦5m – ₦15m",
  "₦15m+",
  "Under US$5k",
  "US$5k – $20k",
  "US$20k+",
  "Need advice",
] as const;

export const budgetFundingOptions = [
  "Budget approved — need a scoped estimate",
  "Preparing a business case for leadership",
  "Exploring ballpark costs for later",
] as const;

export const timing = [
  "Within a month",
  "1–3 months",
  "3–6 months",
  "Later this year",
  "Exploring options",
] as const;

export const methods = [
  "WhatsApp",
  "Phone call",
  "Video call (Google Meet / Zoom)",
  "Email",
] as const;

export const callWindows = [
  "Morning (9am – 12pm WAT)",
  "Afternoon (12pm – 4pm WAT)",
  "Late afternoon (4pm – 6pm WAT)",
  "Flexible",
] as const;

export const authorityOptions = [
  "Final decision-maker (Founder / C-suite / Director)",
  "Co-decision-maker / project sponsor",
  "Evaluating & shortlisting for leadership",
  "Researching on behalf of a team or client",
] as const;

export const companySizes = [
  "Solo founder / 1–5 people",
  "6–25 people",
  "26–100 people",
  "100+ people / Enterprise",
] as const;

export const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "mail.com",
  "ymail.com",
]);

export type DynamicQuestion =
  | {
      id: string;
      group: string;
      label: string;
      type: "select";
      required: boolean;
      placeholder: string;
      options: readonly string[];
      hint?: string;
    }
  | {
      id: string;
      group: string;
      label: string;
      type: "text";
      required: boolean;
      placeholder: string;
      maxLength: number;
      hint?: string;
    };

export const dynamicQuestionMap: Record<string, readonly DynamicQuestion[]> = {
  "0": [
    {
      id: "creative_format",
      group: "Creative & Production",
      label: "Primary production format",
      type: "select",
      required: true,
      placeholder: "Choose a format",
      options: [
        "AI video ads (social / performance)",
        "Commercial brand or product film",
        "Motion graphics / product explainer",
        "Brand storytelling / launch narrative",
        "Multi-channel creative campaign",
      ],
    },
    {
      id: "creative_channels",
      group: "Creative & Production",
      label: "Primary distribution channel",
      type: "select",
      required: true,
      placeholder: "Choose a channel",
      options: [
        "Paid social (Meta / TikTok / YouTube)",
        "Website & landing pages",
        "TV / cinema / outdoor",
        "Sales or investor presentations",
        "Multi-channel launch",
      ],
    },
    {
      id: "creative_assets",
      group: "Creative & Production",
      label: "Current brand & product assets",
      type: "select",
      required: true,
      placeholder: "Choose asset readiness",
      options: [
        "Ready (brand guide, product visuals & claims)",
        "Partial (have product visuals, need creative direction)",
        "Starting from scratch",
      ],
    },
  ],
  "1": [
    {
      id: "ai_objective",
      group: "Artificial Intelligence",
      label: "Primary AI objective",
      type: "select",
      required: true,
      placeholder: "Choose an AI objective",
      options: [
        "Automate internal operations & approvals",
        "Customer support or lead-qualification agent",
        "Document search & drafting from approved sources",
        "Integrate AI into existing CRM / ERP / software",
        "Executive AI audit & roadmap before building",
      ],
    },
    {
      id: "ai_volume",
      group: "Artificial Intelligence",
      label: "Estimated monthly volume of requests or records",
      type: "select",
      required: true,
      placeholder: "Choose monthly volume",
      options: [
        "Under 500 / month",
        "500 – 5,000 / month",
        "5,000 – 50,000 / month",
        "50,000+ / month",
      ],
    },
    {
      id: "ai_readiness",
      group: "Artificial Intelligence",
      label: "Current data & systems readiness",
      type: "select",
      required: true,
      placeholder: "Choose readiness level",
      options: [
        "Structured data & APIs ready",
        "Documents / spreadsheets exist, need organising",
        "Legacy systems — need integration review",
        "Not sure yet",
      ],
    },
  ],
  "2": [
    {
      id: "digital_stage",
      group: "Digital & Technology",
      label: "New build or existing product?",
      type: "select",
      required: true,
      placeholder: "Choose project stage",
      options: [
        "Brand-new build from scratch",
        "Redesign / rebuild of an existing live product",
        "Adding major features or integrations",
        "UX audit & interface redesign",
      ],
    },
    {
      id: "digital_scope",
      group: "Digital & Technology",
      label: "Primary platform scope",
      type: "select",
      required: true,
      placeholder: "Choose platform scope",
      options: [
        "Corporate / marketing website",
        "Enterprise multi-team platform + CMS",
        "E-commerce storefront with payments & delivery",
        "Custom web portal / internal software",
        "Mobile app (iOS / Android)",
      ],
    },
    {
      id: "digital_integrations",
      group: "Digital & Technology",
      label: "Key systems to connect (optional)",
      type: "text",
      required: false,
      placeholder: "e.g. Paystack, HubSpot, ERP, Sanity CMS, WhatsApp API",
      maxLength: 300,
    },
  ],
  "3": [
    {
      id: "growth_goal",
      group: "Marketing & Growth",
      label: "Primary commercial objective",
      type: "select",
      required: true,
      placeholder: "Choose a growth objective",
      options: [
        "Generate qualified B2B / enterprise leads",
        "Scale e-commerce / online revenue",
        "Grow organic search & AI visibility (SEO / GEO)",
        "Improve landing page & funnel conversion rate",
        "Full-funnel paid + organic growth",
      ],
    },
    {
      id: "growth_spend",
      group: "Marketing & Growth",
      label: "Current or planned monthly media spend",
      type: "select",
      required: true,
      placeholder: "Choose monthly spend",
      options: [
        "Not spending yet",
        "Under ₦1m / US$1k monthly",
        "₦1m – ₦5m (US$1k – $5k) monthly",
        "₦5m – ₦15m (US$5k – $15k) monthly",
        "₦15m+ (US$15k+) monthly",
      ],
    },
    {
      id: "growth_tracking",
      group: "Marketing & Growth",
      label: "Current CRM & conversion tracking",
      type: "select",
      required: true,
      placeholder: "Choose tracking setup",
      options: [
        "CRM + analytics tracking revenue",
        "Basic website analytics only",
        "Tracked manually (WhatsApp / spreadsheets)",
        "No tracking set up yet",
      ],
    },
  ],
  unsure: [
    {
      id: "unsure_bottleneck",
      group: "Help us point you to the right team",
      label: "Biggest business bottleneck right now",
      type: "select",
      required: true,
      placeholder: "Choose the main bottleneck",
      options: [
        "Not enough qualified enquiries or sales",
        "Outdated website or weak brand credibility",
        "Manual team work slowing operations",
        "Low return on current marketing spend",
        "Launching a new product or entering a new market",
      ],
    },
    {
      id: "unsure_stage",
      group: "Help us point you to the right team",
      label: "Current business stage",
      type: "select",
      required: true,
      placeholder: "Choose your business stage",
      options: [
        "Established enterprise / multi-location",
        "Growing SME with active revenue",
        "Funded startup preparing to scale",
        "Early-stage / pre-launch",
      ],
    },
  ],
};

export function getActivePillarKeys(selectedSlugs: string[]): string[] {
  const keys = new Set<string>();
  for (const slug of selectedSlugs) {
    if (slug === "unsure") {
      keys.add("unsure");
      continue;
    }
    const found = pages.find((p) => p.slug === slug);
    if (found) keys.add(String(found.i));
  }
  const ordered = pillars
    .map((p) => String(p.i))
    .filter((k) => keys.has(k));
  if (keys.has("unsure")) ordered.push("unsure");
  return ordered;
}

export function getDynamicQuestions(selectedSlugs: string[]): DynamicQuestion[] {
  const keys = getActivePillarKeys(selectedSlugs);
  const out: DynamicQuestion[] = [];
  for (const key of keys) {
    const qs = dynamicQuestionMap[key];
    if (qs) out.push(...qs);
  }
  return out;
}

export function getDynamicQuestionGroups(
  selectedSlugs: string[],
): { key: string; title: string; questions: readonly DynamicQuestion[] }[] {
  return getActivePillarKeys(selectedSlugs)
    .map((key) => {
      const questions = dynamicQuestionMap[key] || [];
      return {
        key,
        title: questions[0]?.group || "Project specifics",
        questions,
      };
    })
    .filter((g) => g.questions.length > 0);
}

export function requiresWebsite(
  selectedSlugs: string[],
  dynamicAnswers: Record<string, string>,
): boolean {
  const digitalStage = dynamicAnswers.digital_stage || "";
  const growthGoal = dynamicAnswers.growth_goal || "";
  const hasDigitalOrGrowth = selectedSlugs.some((slug) => {
    const found = pages.find((p) => p.slug === slug);
    return found && (found.i === 2 || found.i === 3);
  });
  if (!hasDigitalOrGrowth) return false;
  return (
    digitalStage === "Redesign / rebuild of an existing live product" ||
    digitalStage === "Adding major features or integrations" ||
    growthGoal === "Improve landing page & funnel conversion rate"
  );
}

export function validatePhoneWithCountryCode(phone: string): string | null {
  const clean = phone.trim();
  if (!clean) return "Enter your phone number with country code (e.g. +234 816 079 9990).";
  if (!clean.startsWith("+")) {
    return "Start with your country code, including the + sign (e.g. +234 816 079 9990).";
  }
  if (!/^\+[0-9\s\-().]+$/.test(clean)) {
    return "Use only digits, spaces, hyphens or parentheses after the + country code.";
  }
  const digits = clean.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    return "Enter a valid phone number with 8 to 15 digits including the country code.";
  }
  return null;
}

export function validateEmail(email: string): string | null {
  const clean = email.trim();
  if (!clean) return "Enter your email address.";
  if (clean.length > 250 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
    return "Enter a valid email address (e.g. name@company.com).";
  }
  return null;
}

export function isFreeEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1] || "";
  return FREE_EMAIL_DOMAINS.has(domain);
}

export function validateWebsite(url: string, required = false): string | null {
  const clean = url.trim();
  if (!clean) {
    return required
      ? "Add your current website URL so we can review it before our conversation."
      : null;
  }
  if (clean.length > 250) return "Enter a shorter website URL.";
  const withoutProtocol = clean.replace(/^https?:\/\//i, "").trim();
  if (!/^([a-z0-9-]+\.)+[a-z]{2,}(\/.*)?$/i.test(withoutProtocol)) {
    return "Enter a valid website address (e.g. company.com or https://company.com).";
  }
  return null;
}

export function isMeaningfulGoals(text: string): boolean {
  const clean = text.trim();
  if (clean.length < 25 || clean.length > 3000) return false;
  const words = clean
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);
  return new Set(words).size >= 4;
}

export type QualificationTier =
  | "Priority — Fast-track Discovery Call"
  | "Qualified — Senior Review & Follow Up"
  | "Exploratory — Async Qualification";

export type QualificationResult = {
  score: number;
  tier: QualificationTier;
  summary: string;
  signals: string[];
};

export function scoreQualification(input: {
  budget: string;
  budgetFunding?: string;
  timeline: string;
  authority: string;
  companySize: string;
  email: string;
  goals: string;
  website?: string;
  dynamicAnswers?: Record<string, string>;
}): QualificationResult {
  let score = 0;
  const signals: string[] = [];

  // Budget weight (0–30)
  const budgetScores: Record<string, number> = {
    "₦15m+": 30,
    "US$20k+": 30,
    "₦5m – ₦15m": 25,
    "US$5k – $20k": 24,
    "₦1m – ₦5m": 16,
    "Under US$5k": 10,
    "Under ₦1m": 6,
    "Need advice": 10,
  };
  const bScore = budgetScores[input.budget] ?? 0;
  score += bScore;
  if (bScore >= 24) signals.push(`Strong budget (${input.budget})`);
  else if (input.budget === "Need advice" && input.budgetFunding) {
    if (input.budgetFunding.startsWith("Budget approved")) {
      score += 10;
      signals.push("Budget approved (needs scope estimate)");
    } else if (input.budgetFunding.startsWith("Preparing")) {
      score += 5;
      signals.push("Preparing leadership business case");
    } else {
      signals.push("Exploring ballpark pricing");
    }
  } else {
    signals.push(`Budget: ${input.budget}`);
  }

  // Timeline urgency (0–20)
  const timelineScores: Record<string, number> = {
    "Within a month": 20,
    "1–3 months": 17,
    "3–6 months": 10,
    "Later this year": 5,
    "Exploring options": 3,
  };
  score += timelineScores[input.timeline] ?? 0;
  if ((timelineScores[input.timeline] ?? 0) >= 17) {
    signals.push(`Near-term timeline (${input.timeline})`);
  }

  // Decision-making authority (0–20)
  if (input.authority.startsWith("Final decision-maker")) {
    score += 20;
    signals.push("Direct final decision-maker");
  } else if (input.authority.startsWith("Co-decision-maker")) {
    score += 15;
    signals.push("Co-decision-maker / sponsor");
  } else if (input.authority.startsWith("Evaluating")) {
    score += 10;
    signals.push("Shortlisting for leadership");
  } else {
    score += 4;
    signals.push("Researching on behalf of a team");
  }

  // Company size (0–10)
  const sizeScores: Record<string, number> = {
    "100+ people / Enterprise": 10,
    "26–100 people": 8,
    "6–25 people": 6,
    "Solo founder / 1–5 people": 3,
  };
  score += sizeScores[input.companySize] ?? 0;

  // Brief clarity & work context (0–10)
  if (input.goals.trim().length >= 90) {
    score += 6;
    signals.push("Detailed project context supplied");
  } else if (input.goals.trim().length >= 45) {
    score += 3;
  }
  if (!isFreeEmail(input.email)) {
    score += 4;
    signals.push("Company domain email");
  }

  // Optional marketing spend boost (0–10)
  const spend = input.dynamicAnswers?.growth_spend || "";
  if (spend.startsWith("₦15m+")) {
    score += 10;
    signals.push(`High media spend (${spend})`);
  } else if (spend.startsWith("₦5m – ₦15m")) {
    score += 8;
    signals.push(`Active media spend (${spend})`);
  } else if (spend.startsWith("₦1m – ₦5m")) {
    score += 5;
  }

  // Website bonus signal
  if (input.website && input.website.trim()) {
    signals.push("Existing website provided");
  }

  const clamped = Math.min(100, Math.max(0, Math.round(score)));
  let tier: QualificationTier;
  let summary: string;
  if (clamped >= 70) {
    tier = "Priority — Fast-track Discovery Call";
    summary =
      "High buying readiness with strong budget, decision authority, and near-term urgency.";
  } else if (clamped >= 45) {
    tier = "Qualified — Senior Review & Follow Up";
    summary =
      "Solid commercial fit. Worth senior lead review and a tailored scoping follow-up.";
  } else {
    tier = "Exploratory — Async Qualification";
    summary =
      "Early-stage or lower-budget enquiry. Respond with helpful framing before booking senior call time.";
  }

  return { score: clamped, tier, summary, signals };
}
