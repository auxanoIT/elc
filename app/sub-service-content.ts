export type DeliverableCard = {
  title: string;
  body: string;
  artifact: string;
  image?: string;
  imageAlt?: string;
  vignetteTag?: string;
  overlayKind?: "waveform" | "spec" | "chip" | "none";
};

export type SubServiceExtra = {
  badge: string;
  deliverables: [DeliverableCard, DeliverableCard, DeliverableCard];
  extraFaqs: [string, string][];
  ctaLabel: string;
};

export type PillarVisualConfig = {
  frames: [string, string, string, string];
  framePosition?: string;
  highlights: [string, string, string];
  process: [
    { step: string; title: string; body: string },
    { step: string; title: string; body: string },
    { step: string; title: string; body: string },
  ];
  projectSlugs: string[];
  labIndex?: number;
};

export const pillarVisuals: Record<number, PillarVisualConfig> = {
  0: {
    frames: ["/reel/5.webp", "/0.webp", "/1.webp", "/reel/1.webp"],
    highlights: [
      "Live shoots, AI scenes & motion",
      "Channel-ready cuts planned together",
      "Clear rights & source handover",
    ],
    process: [
      {
        step: "01",
        title: "Brief & angle",
        body: "We agree the buying tension, the opening three seconds, and every placement before cameras or prompts start.",
      },
      {
        step: "02",
        title: "Frames & production",
        body: "Review key frames, scripts, and visual treatments early—combining live footage, AI generation, or motion cleanly.",
      },
      {
        step: "03",
        title: "Edit & rollout",
        body: "Deliver widescreen, vertical, captioned, and A/B opening cuts ready for launch day and paid testing.",
      },
    ],
    projectSlugs: ["aero", "sola", "ist"],
  },
  1: {
    frames: [
      "/reel/2.webp",
      "/reel/6.webp",
      "/industries/technology.webp",
      "/industries/professional-services.webp",
    ],
    highlights: [
      "Grounded in your approved sources",
      "Human-in-the-loop approval limits",
      "Logged, monitored & measurable pilots",
    ],
    process: [
      {
        step: "01",
        title: "Audit the queue",
        body: "Trace one recurring workflow, the tools involved, data access rules, and where a human reviewer must sign off.",
      },
      {
        step: "02",
        title: "Build & evaluate",
        body: "Test a working prototype against real historical requests, scoring accuracy, safe escalations, and review time.",
      },
      {
        step: "03",
        title: "Connect & monitor",
        body: "Deploy inside your existing software with activity logs, retry handling, and clear team handover.",
      },
    ],
    projectSlugs: ["energychain", "ideal", "ist", "auxano"],
    labIndex: 1,
  },
  2: {
    frames: [
      "/work/ist.webp",
      "/work/itshop-mobile.webp",
      "/work/ideal.webp",
      "/work/auxano-mobile.webp",
    ],
    framePosition: "top",
    highlights: [
      "Next.js & headless CMS architecture",
      "Tested on real Nigerian mobile networks",
      "SEO-safe migration & editor training",
    ],
    process: [
      {
        step: "01",
        title: "Map journeys",
        body: "Inventory high-value pages, buyer paths, integrations, and URL structures before designing a single layout.",
      },
      {
        step: "02",
        title: "Prototype & build",
        body: "Validate interactive flows early, then engineer accessible components, CMS controls, and reliable integrations.",
      },
      {
        step: "03",
        title: "Migrate & launch",
        body: "Verify redirects, Core Web Vitals, forms, and checkout edge cases, then train your team to publish independently.",
      },
    ],
    projectSlugs: ["ist", "itshop", "ideal", "auxano"],
    labIndex: 0,
  },
  3: {
    frames: [
      "/1.webp",
      "/work/itshop.webp",
      "/reel/6.webp",
      "/industries/retail-ecommerce.webp",
    ],
    framePosition: "top",
    highlights: [
      "Campaigns reconciled to closed sales",
      "Landing pages & tracking aligned",
      "Transparent spend & weekly reviews",
    ],
    process: [
      {
        step: "01",
        title: "Baseline & offer",
        body: "Audit current traffic, conversion friction, unit economics, and what your sales team counts as a qualified opportunity.",
      },
      {
        step: "02",
        title: "Connect & launch",
        body: "Pair targeted campaigns with matched landing pages, clean event tracking, and structured CRM follow-up.",
      },
      {
        step: "03",
        title: "Reconcile & scale",
        body: "Compare spend against closed orders and qualified calls across a full buying cycle before expanding budget.",
      },
    ],
    projectSlugs: ["itshop", "ist", "sola", "aero"],
    labIndex: 2,
  },
};

export const subServiceExtras: Record<string, SubServiceExtra> = {
  "ai-video-ads": {
    badge: "Performance Creative · Video Testing",
    ctaLabel: "Scope your video ads",
    deliverables: [
      {
        title: "Three distinct opening hooks",
        body: "Each variant tests a different buying trigger in the first three seconds while holding your offer, pricing, and landing experience steady.",
        artifact: "3 hook scripts & shot treatments",
        image: "/pillars/ai-video-ads-1.webp",
        imageAlt: "Opening commercial macro frame for AI video advertising",
        vignetteTag: "0–3S · 3 HOOKS",
        overlayKind: "chip",
      },
      {
        title: "Generated scenes & vertical masters",
        body: "High-craft AI sequences blended with your approved product shots, paced and captioned for TikTok, Instagram Reels, and YouTube Shorts.",
        artifact: "9:16, 4:5 & 16:9 captioned cuts",
        image: "/pillars/ai-video-ads-2.webp",
        imageAlt: "Dark studio backdrop for generated video ad cuts",
        vignetteTag: "Hooks · Pacing · Offers",
      },
      {
        title: "Creative performance scorecard",
        body: "Clean tracking codes per cut so your team compares cost per qualified enquiry or paid order rather than vanity views alone.",
        artifact: "Variant tracking & test summary",
        image: "/pillars/ai-video-ads-3.webp",
        imageAlt: "Cost-per-order comparison scorecard across three ad hooks",
        vignetteTag: "9:16 · 16:9 CUTS",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "How do you keep generated scenes faithful to our real product?",
        "We anchor generations on your approved product photography, packaging typography, and brand palette, and reserve live photography or clear composite passes wherever exact product accuracy matters.",
      ],
      [
        "How quickly can we test new opening variations?",
        "Because the script, voiceover, and closing offer share one modular timeline, we can iterate fresh 3-second openings without re-building the entire campaign.",
      ],
    ],
  },
  "commercial-video-production": {
    badge: "Live Production · Brand & Product Film",
    ctaLabel: "Plan your commercial shoot",
    deliverables: [
      {
        title: "Treatment & multi-crop shot list",
        body: "Every scene is planned around the questions buyers ask before they commit, framed safely for both widescreen web headers and vertical feeds.",
        artifact: "Director treatment & shot plan",
        image: "/pillars/commercial-video-production-1.webp",
        imageAlt: "Cinema camera rigged on set in a dark commercial studio",
        vignetteTag: "16:9 · 9:16 SAFE",
        overlayKind: "chip",
      },
      {
        title: "Full shoot coordination",
        body: "Casting, location scouting, crew scheduling, and on-set direction structured so you get maximum usable footage from every shoot day.",
        artifact: "Shoot schedule, crew & usage plan",
        image: "/pillars/commercial-video-production-2.webp",
        imageAlt: "Commercial production lighting mood backdrop",
        vignetteTag: "Casting · Crew · Schedule",
      },
      {
        title: "Graded masters & channel cutdowns",
        body: "Finished colour grade, sound mix, subtitles, and agreed cutdowns delivered ready for web, paid social, and presentations.",
        artifact: "Hero film + agreed cutdowns",
        image: "/pillars/commercial-video-production-3.webp",
        imageAlt: "Warm colour-graded commercial film portrait frame",
        vignetteTag: "4K · MASTER CUTS",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can you film on location at our office, factory, or retail space?",
        "Yes. Showing real facilities, technicians, or customer environments is often the strongest way to build trust before a site visit.",
      ],
      [
        "What rights and raw assets are included?",
        "Music licensing, talent usage terms, territory scope, and source delivery are agreed explicitly in the production schedule before shoot day.",
      ],
    ],
  },
  "motion-graphics": {
    badge: "2D / 3D Motion · Product Explainers",
    ctaLabel: "Scope motion graphics",
    deliverables: [
      {
        title: "Storyboard & bespoke style frames",
        body: "Preview the exact typography, colour balance, and visual metaphors in static frames before full animation begins.",
        artifact: "Approved script & style frames",
        image: "/pillars/motion-graphics-1.webp",
        imageAlt: "Three-frame storyboard strip with motion curve preview",
        overlayKind: "none",
      },
      {
        title: "Timed animation & sound design",
        body: "Fluid UI, diagram, and brand-identity motion paced so complex workflows read clearly in under 30 seconds.",
        artifact: "Full-motion master with SFX",
        image: "/pillars/motion-graphics-2.webp",
        imageAlt: "Dark moody motion design backdrop",
        vignetteTag: "Timing · Motion · SFX",
      },
      {
        title: "Web loops & social exports",
        body: "Lightweight web-optimised loops, muted-first social cuts with captions, and crisp fallback stills for reduced-motion settings.",
        artifact: "Web & social export pack",
        image: "/pillars/motion-graphics-3.webp",
        imageAlt: "Multi-track web loop and social export timeline",
        vignetteTag: "WEB · SOCIAL PACK",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can you animate our existing Figma screens or brand guidelines?",
        "Yes. We work directly from your design files and component tokens so the motion system feels native to your product.",
      ],
      [
        "Do you supply lightweight assets for web pages?",
        "Yes. Alongside social video exports, we prepare compressed MP4/WebM loops and crisp poster stills that keep pages fast.",
      ],
    ],
  },
  "brand-storytelling": {
    badge: "Editorial Narrative · Brand Voice",
    ctaLabel: "Shape your brand story",
    deliverables: [
      {
        title: "Founder, staff & buyer interviews",
        body: "Structured conversations that uncover the real craft, material choices, and turning points only your business can claim.",
        artifact: "Interview synthesis & insight notes",
        image: "/pillars/brand-storytelling-1.webp",
        imageAlt: "Editorial studio interview portrait of a Nigerian founder",
        overlayKind: "waveform",
      },
      {
        title: "Narrative & voice framework",
        body: "A practical messaging guide showing how to explain why your company exists without generic agency clichés.",
        artifact: "Brand narrative & tone guide",
        image: "/pillars/brand-storytelling-2.webp",
        imageAlt: "Dark narrative framework surface backdrop",
        vignetteTag: "Voice · Tone · Proof",
      },
      {
        title: "Launch story for film & web",
        body: "Turn the core story into a flagship launch script and matching web copy ready for your homepage and about page.",
        artifact: "Flagship script & web copy",
        image: "/pillars/brand-storytelling-3.webp",
        imageAlt: "Terracotta-orange cyclorama soundstage ready for a launch film",
        vignetteTag: "16:9 · WEB CUT",
      },
    ],
    extraFaqs: [
      [
        "Is brand storytelling useful for B2B companies?",
        "Yes—especially when buyers compare similar specs. Clear proof of how you make decisions and support customers builds conviction before a sales call.",
      ],
      [
        "Can this feed directly into a website rebuild or film?",
        "Yes. Most teams commission brand storytelling right before launching a new flagship site or hero campaign.",
      ],
    ],
  },
  "creative-campaigns": {
    badge: "Integrated Concepts · Multi-Channel Rollout",
    ctaLabel: "Develop a campaign concept",
    deliverables: [
      {
        title: "Audience tension & creative territories",
        body: "Two to three distinct conceptual directions anchored in a real buyer insight, evaluated against your commercial goal.",
        artifact: "Creative territory deck",
        image: "/pillars/creative-campaigns-1.webp",
        imageAlt: "Three conceptual campaign territory boards side by side",
        overlayKind: "none",
      },
      {
        title: "Campaign identity & hero copy",
        body: "Visual direction, headline system, and key frames built to hold together from outdoor placements down to a 6-second reel.",
        artifact: "Visual system & copy toolkit",
        image: "/pillars/creative-campaigns-2.webp",
        imageAlt: "Warm lit studio backdrop for campaign identity",
        vignetteTag: "Identity · Copy · Frames",
      },
      {
        title: "Channel rollout & test matrix",
        body: "Practical launch sequencing specifying which formats hit awareness, retargeting, and landing pages together.",
        artifact: "Rollout calendar & asset matrix",
        image: "/pillars/creative-campaigns-3.webp",
        imageAlt: "Multi-channel launch rollout calendar for outdoor, reel and web",
        vignetteTag: "MULTI-CHANNEL",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can you match the campaign visuals to our landing pages?",
        "Yes. Keeping the exact visual promise from the ad straight into the landing page hero prevents drop-off after the click.",
      ],
      [
        "Can you coordinate with our internal marketing or media team?",
        "Yes. We deliver clear asset specs, copy variations, and creative testing notes your internal or paid media team can run immediately.",
      ],
    ],
  },
  "custom-ai-development": {
    badge: "Applied AI · Internal Tools & RAG",
    ctaLabel: "Scope a custom AI build",
    deliverables: [
      {
        title: "Workflow & data readiness audit",
        body: "Map where your team loses time searching documents or drafting replies, and verify which approved sources can power the tool.",
        artifact: "Data audit & architecture brief",
        image: "/pillars/custom-ai-development-1.webp",
        imageAlt: "Diagram mapping approved SOPs, catalogues and policies into a verified AI index",
        overlayKind: "none",
      },
      {
        title: "Source-grounded prototype",
        body: "A working application tested on representative business cases that cites approved documents and flags missing evidence.",
        artifact: "Evaluated prototype build",
        image: "/pillars/custom-ai-development-2.webp",
        imageAlt: "Dark backdrop for source-grounded AI system architecture",
        vignetteTag: "Sources · Citations · Rules",
      },
      {
        title: "Evaluation suite & deployment",
        body: "Automated accuracy checks, permission controls, usage monitoring, and team training for confident daily adoption.",
        artifact: "Production build & eval suite",
        image: "/pillars/custom-ai-development-3.webp",
        imageAlt: "Grounded AI evaluation suite showing citation match and escalation checks",
        vignetteTag: "EVAL · PRODUCTION",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "How do you prevent the AI from inventing answers?",
        "We constrain generation to retrieved approved sources, require inline citations, and instruct the system to escalate whenever confidence or source coverage is low.",
      ],
      [
        "Which document formats can the system read?",
        "PDFs, product catalogues, internal policies, Notion/Google Docs, and structured databases—parsed and indexed with role-based access rules.",
      ],
    ],
  },
  "ai-agents": {
    badge: "Agentic Workflows · Human-in-the-Loop",
    ctaLabel: "Scope an AI agent pilot",
    deliverables: [
      {
        title: "Action permissions & stop rules",
        body: "Explicit boundaries defining which lookups run automatically and which pricing, refund, or commitment actions require human approval.",
        artifact: "Permission matrix & escalation rules",
        image: "/pillars/ai-agents-1.webp",
        imageAlt: "Agent permission matrix separating automatic lookups from human approvals",
        overlayKind: "none",
      },
      {
        title: "Tool-connected agent build",
        body: "An assistant connected cleanly to your CRM, catalogue, calendar, or ticketing APIs with structured inputs and predictable outputs.",
        artifact: "Connected agent & tool layer",
        image: "/pillars/ai-agents-2.webp",
        imageAlt: "Dark moody backdrop for tool-connected AI agent workflow",
        vignetteTag: "Tools · Limits · Handoffs",
      },
      {
        title: "Failure tests & audit logs",
        body: "Adversarial edge-case testing plus full conversation and tool-call logging so supervisors can audit every decision.",
        artifact: "Test suite & activity dashboard",
        image: "/pillars/ai-agents-3.webp",
        imageAlt: "Timestamped AI agent tool-call and human handoff audit log",
        vignetteTag: "LOGS · AUDIT TRAIL",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can an AI agent handle WhatsApp or email enquiries after hours?",
        "Yes. It can gather missing project details, answer published policy questions, and queue a clean morning handover for your sales or support rep.",
      ],
      [
        "What happens when a customer asks something unusual?",
        "Stop rules detect out-of-scope terms, disputes, or low-confidence answers and route the thread straight to a named person with full context.",
      ],
    ],
  },
  "ai-automation": {
    badge: "Operations · Inbox & CRM Routing",
    ctaLabel: "Automate a workflow",
    deliverables: [
      {
        title: "End-to-end process map",
        body: "Document how enquiries, forms, and internal handoffs move today—exposing duplicate typing, missed follow-ups, and bottlenecks.",
        artifact: "Current vs target workflow map",
        image: "/pillars/ai-automation-1.webp",
        imageAlt: "Enquiry workflow diagram routing web forms to assigned reps with SLA timers",
        overlayKind: "none",
      },
      {
        title: "Deterministic routing & reminders",
        body: "Combine rock-solid rules for dates, territories, and SLAs with AI classification only where unstructured text needs parsing.",
        artifact: "Live automation & SLA alerts",
        image: "/pillars/ai-automation-2.webp",
        imageAlt: "Dark backdrop for automated routing rules and SLAs",
        vignetteTag: "Routing · SLAs · Stop Rules",
      },
      {
        title: "Exception view & team handover",
        body: "Clear failure alerts, retry queues, and documentation so your operations team stays in control without developer help.",
        artifact: "Exception dashboard & runbook",
        image: "/pillars/ai-automation-3.webp",
        imageAlt: "Exception monitor showing healthy retry queues and zero dropped enquiries",
        vignetteTag: "ZERO-RETYPE FLOW",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "What if an external API goes down temporarily?",
        "We build idempotent retries, dead-letter alerts, and fallback notifications so enquiries are never silently dropped.",
      ],
      [
        "Do we need to replace our current CRM or inbox?",
        "No. We connect the tools your team already uses—forms, email, WhatsApp, spreadsheets, or CRM—around one reliable pipeline.",
      ],
    ],
  },
  "ai-integrations": {
    badge: "System Integration · Embedded AI",
    ctaLabel: "Plan an AI integration",
    deliverables: [
      {
        title: "API & permission feasibility review",
        body: "Verify supported endpoints, rate limits, authentication flows, and user-level permissions across your existing software stack.",
        artifact: "Integration feasibility spec",
        image: "/pillars/ai-integrations-1.webp",
        imageAlt: "API architecture connecting CRM, ERP and portal through scoped user tokens",
        overlayKind: "none",
      },
      {
        title: "Contextual UI inside existing tools",
        body: "Surface summaries, draft replies, or next-best actions right inside the CRM, ERP, or portal your staff already open every morning.",
        artifact: "Embedded feature integration",
        image: "/pillars/ai-integrations-2.webp",
        imageAlt: "Minimalist obsidian engineering studio backdrop",
        vignetteTag: "Auth · Schemas · Sync",
      },
      {
        title: "Retry logic & integration tests",
        body: "Automated tests covering timeouts, schema shifts, and permission boundaries before shipping to your wider team.",
        artifact: "Hardened integration & test logs",
        image: "/pillars/ai-integrations-3.webp",
        imageAlt: "Integration test suite verifying retries, schemas and auth guards",
        vignetteTag: "RETRIES · LIVE OPS",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can you add AI to our existing Next.js site or customer portal?",
        "Yes. We can embed guided search, brief qualification, or support assistants directly into your web app with matching design tokens.",
      ],
      [
        "How do you control token and API costs?",
        "We use right-sized models per task, cache repeated lookups, set per-user rate limits, and log usage so costs remain predictable.",
      ],
    ],
  },
  "ai-consulting": {
    badge: "Strategy & Readiness · Pilot Roadmap",
    ctaLabel: "Book an AI discovery",
    deliverables: [
      {
        title: "Cross-team workflow interviews",
        body: "Speak directly with frontline staff, operations leads, and technical owners to separate real bottlenecks from AI hype.",
        artifact: "Discovery notes & queue audit",
        image: "/pillars/ai-consulting-1.webp",
        imageAlt: "Dark architectural workspace prepared for cross-team AI discovery interviews",
        overlayKind: "waveform",
      },
      {
        title: "Value & feasibility scorecard",
        body: "Rank candidate use cases by monthly volume, review overhead, error risk, data readiness, and expected payback.",
        artifact: "Prioritised AI scorecard",
        image: "/pillars/ai-consulting-2.webp",
        imageAlt: "Dark tonal backdrop for AI feasibility scoring",
        vignetteTag: "Value · Cost · Feasibility",
      },
      {
        title: "90-day pilot brief & guardrails",
        body: "A clear technical scope, data-privacy checklist, and success threshold for one focused pilot before larger investment.",
        artifact: "Pilot brief & adoption roadmap",
        image: "/pillars/ai-consulting-3.webp",
        imageAlt: "Ninety-day AI pilot roadmap showing audit, pilot and rollout stages",
        vignetteTag: "PILOT ROADMAP",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "What if AI isn’t the right solution for our problem?",
        "We tell you directly. When simple workflow automation, cleaner forms, or a software fix solves the problem faster and cheaper, we recommend that instead.",
      ],
      [
        "How long does an AI consulting engagement take?",
        "Typically one to two weeks from team interviews to a scored shortlist and concrete pilot specification.",
      ],
    ],
  },
  "enterprise-websites": {
    badge: "Next.js Platforms · CMS & SEO Migration",
    ctaLabel: "Plan your enterprise site",
    deliverables: [
      {
        title: "Content inventory & IA",
        body: "Audit every page earning visits or enquiries, simplify navigation around buyer tasks, and map every legacy URL before redesigning.",
        artifact: "Sitemap, IA & redirect map",
        image: "/pillars/enterprise-websites-1.webp",
        imageAlt: "Information architecture tree mapping legacy paths to 301 redirect routes",
        overlayKind: "none",
      },
      {
        title: "Accessible design system & CMS",
        body: "Reusable Next.js page sections, editorial preview controls, and strict design governance so marketing ships pages without breaking layout.",
        artifact: "Component library & CMS templates",
        image: "/pillars/enterprise-websites-2.webp",
        imageAlt: "Dark architectural surface for design system templates",
        vignetteTag: "Design System · CMS · A11y",
      },
      {
        title: "Performance QA & SEO migration",
        body: "Structured data, Core Web Vitals optimisation, end-to-end redirect verification, and recorded editor training for your team.",
        artifact: "Launch QA & editor playbook",
        image: "/pillars/enterprise-websites-3.webp",
        imageAlt: "Core Web Vitals panel showing fast LCP, zero layout shift and verified redirects",
        vignetteTag: "CORE WEB VITALS",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can we connect forms directly to our CRM and analytics?",
        "Yes. Every enquiry form preserves UTM campaign attribution, validates inputs cleanly, and routes submissions into your CRM or mailbox.",
      ],
      [
        "How fast will the rebuilt website load on mobile data?",
        "We build static-first Next.js pages with responsive WebP/AVIF media and minimal client JavaScript so key pages load rapidly on 3G/4G connections.",
      ],
    ],
  },
  "ecommerce-development": {
    badge: "Online Storefronts · Checkout & Fulfilment",
    ctaLabel: "Plan your online store",
    deliverables: [
      {
        title: "Catalogue & PDP architecture",
        body: "Clear variant selection, delivery cost transparency, and mobile-first product pages built around how customers actually compare items.",
        artifact: "Storefront UX & catalogue model",
        image: "/pillars/ecommerce-development-1.webp",
        imageAlt: "Mobile product page card showing variant selection and delivery cost preview",
        overlayKind: "none",
      },
      {
        title: "Payment & delivery integrations",
        body: "Clean integration with Paystack, Flutterwave, or international gateways alongside zone-based shipping and inventory sync.",
        artifact: "Configured checkout & shipping logic",
        image: "/pillars/ecommerce-development-2.webp",
        imageAlt: "Dark commerce backdrop for payment and shipping integrations",
        vignetteTag: "Paystack · Delivery · Tax",
      },
      {
        title: "Checkout & analytics verification",
        body: "End-to-end testing of paid, cancelled, and failed orders plus accurate purchase event tracking across devices.",
        artifact: "Order reconciliation & QA checklist",
        image: "/pillars/ecommerce-development-3.webp",
        imageAlt: "Checkout verification matrix covering paid, cancelled and failed orders",
        vignetteTag: "CHECKOUT · LIVE",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can you support both Nigerian Naira and international currencies?",
        "Yes. We configure multi-currency pricing, local cards, bank transfers, and international checkout flows based on your merchant setup.",
      ],
      [
        "Can our team manage inventory, discounts, and orders easily?",
        "Yes. Your operations team gets a clear back-office workflow for stock updates, promotions, and fulfilment status.",
      ],
    ],
  },
  "custom-software": {
    badge: "Internal Platforms · Client Portals",
    ctaLabel: "Scope custom software",
    deliverables: [
      {
        title: "Workflow spec & clickable prototype",
        body: "Test roles, approval chains, and edge cases in an interactive prototype with your team before full engineering begins.",
        artifact: "Functional spec & prototype",
        image: "/pillars/custom-software-1.webp",
        imageAlt: "Role-based approval prototype flow from branch request to sign-off",
        overlayKind: "none",
      },
      {
        title: "Role-based web application",
        body: "Clean, reliable software tailored to your exact permissions, audit trails, reporting views, and third-party APIs.",
        artifact: "Production app & API layer",
        image: "/pillars/custom-software-2.webp",
        imageAlt: "Dark backdrop for role-based web application modules",
        vignetteTag: "Roles · Workflows · APIs",
      },
      {
        title: "Data migration & handover",
        body: "Safe migration from spreadsheets or legacy tools, automated tests on critical flows, and thorough documentation.",
        artifact: "Migration script & technical docs",
        image: "/pillars/custom-software-3.webp",
        imageAlt: "Data migration pipeline moving legacy spreadsheets into a role-based portal",
        vignetteTag: "TEAM HANDOVER",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Do we own the source code and data?",
        "Yes. Repositories, infrastructure configuration, and database ownership stay cleanly under your organisation’s accounts.",
      ],
      [
        "Can you build in phases so one team goes live first?",
        "Yes. Starting with one high-friction department proves value early before rolling out secondary modules.",
      ],
    ],
  },
  "mobile-applications": {
    badge: "iOS & Android · Offline-Resilient Apps",
    ctaLabel: "Plan a mobile app",
    deliverables: [
      {
        title: "Device & offline architecture",
        body: "Plan local caching, sync queues, camera/GPS usage, and authentication around real field or consumer connectivity.",
        artifact: "Mobile architecture & flow map",
        image: "/pillars/mobile-applications-1.webp",
        imageAlt: "Offline-first mobile architecture diagram syncing field cache on signal return",
        overlayKind: "none",
      },
      {
        title: "Interactive prototype & app build",
        body: "Fast, responsive mobile screens tested on real mid-range Android and iOS devices rather than desktop simulators alone.",
        artifact: "iOS & Android application build",
        image: "/pillars/mobile-applications-2.webp",
        imageAlt: "Dark backdrop for iOS and Android offline architecture",
        vignetteTag: "iOS · Android · Offline",
      },
      {
        title: "Store release & telemetry",
        body: "App Store and Play Store compliance, crash reporting, analytics events, and staged rollout support.",
        artifact: "Release pipeline & monitoring",
        image: "/pillars/mobile-applications-3.webp",
        imageAlt: "Dual App Store and Google Play release pipeline with crash telemetry",
        vignetteTag: "STORE · RELEASE",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can the app work when field teams lose internet connection?",
        "Yes. We design offline-first storage and conflict-safe background sync so jobs save locally and upload automatically when signal returns.",
      ],
      [
        "Do you handle App Store and Google Play submission?",
        "Yes. We prepare store assets, privacy disclosures, and test builds to guide your release smoothly through review.",
      ],
    ],
  },
  "ui-ux-design": {
    badge: "Product Research · Design Systems",
    ctaLabel: "Improve your product UX",
    deliverables: [
      {
        title: "Task observation & friction audit",
        body: "Watch real users attempt core tasks to pinpoint exactly where pricing, navigation, or form steps cause hesitation.",
        artifact: "UX audit & findings deck",
        image: "/pillars/ui-ux-design-1.webp",
        imageAlt: "Four-step usability flow highlighting user hesitation hotspot",
        overlayKind: "none",
      },
      {
        title: "Interactive Figma prototypes",
        body: "High-fidelity clickable flows validated with real buyers or staff before engineering invests sprint capacity.",
        artifact: "Tested Figma prototype",
        image: "/pillars/ui-ux-design-2.webp",
        imageAlt: "Dark backdrop representing UI/UX flows and states",
        vignetteTag: "Flows · States · Usability",
      },
      {
        title: "Component system & dev handoff",
        body: "Documented tokens, empty/error/loading states, accessibility contrast checks, and direct review with your engineers.",
        artifact: "Design system & specs",
        image: "/pillars/ui-ux-design-3.webp",
        imageAlt: "Design system token sheet showing button states and colour swatches",
        vignetteTag: "DEV HANDOFF",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Can you redesign one critical flow instead of the whole product?",
        "Yes. Onboarding, checkout, and quote configuration are common high-leverage starting points.",
      ],
      [
        "Do you review the built UI alongside our developers?",
        "Yes. Design QA during implementation ensures spacing, states, and responsive details ship as intended.",
      ],
    ],
  },
  "google-ads-management": {
    badge: "Paid Search · High-Intent Capture",
    ctaLabel: "Audit your Google Ads",
    deliverables: [
      {
        title: "Account & conversion audit",
        body: "Eliminate wasted broad-match spend, fix broken conversion events, and verify search terms match genuine commercial intent.",
        artifact: "Search audit & negative keyword list",
        image: "/pillars/google-ads-management-1.webp",
        imageAlt: "Search term audit separating exact commercial queries from negative exclusions",
        overlayKind: "none",
      },
      {
        title: "Intent-grouped campaigns & pages",
        body: "Tight keyword clusters paired with dedicated landing pages so buyers searching for installation don’t land on repair copy.",
        artifact: "Structured search campaigns",
        image: "/pillars/google-ads-management-2.webp",
        imageAlt: "Dark backdrop for search intent and campaign structure",
        vignetteTag: "Queries · Exclusions · Copy",
      },
      {
        title: "Revenue-linked budget reviews",
        body: "Reconcile ad clicks with actual qualified calls and closed deals in your CRM before adjusting bids or ceilings.",
        artifact: "Monthly ROI & pipeline report",
        image: "/pillars/google-ads-management-3.webp",
        imageAlt: "Revenue-linked budget chart connecting ad spend to qualified calls and deals",
        vignetteTag: "REVENUE · ROAS",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Do you work with existing Google Ads accounts?",
        "Yes. Your account, historical data, and billing stay in your ownership while we manage strategy, exclusions, and testing.",
      ],
      [
        "Can you align landing pages with each search ad group?",
        "Yes. Sending high-intent queries to tailored landing pages almost always lowers cost per qualified enquiry.",
      ],
    ],
  },
  "meta-ads-management": {
    badge: "Paid Social · Meta, TikTok & LinkedIn",
    ctaLabel: "Launch paid social tests",
    deliverables: [
      {
        title: "Channel, audience & offer plan",
        body: "Choose the right social platform for your buyer—consumer product demos on Meta/TikTok or B2B offers on LinkedIn.",
        artifact: "Media & offer testing matrix",
        image: "/pillars/meta-ads-management-1.webp",
        imageAlt: "Paid social platform matrix comparing Meta Reels, TikTok and LinkedIn offers",
        overlayKind: "none",
      },
      {
        title: "Structured creative & lead variants",
        body: "Clean ad sets testing distinct hooks, formats, and qualification steps within an agreed monthly media cap.",
        artifact: "Live ad variants & pixel setup",
        image: "/pillars/meta-ads-management-2.webp",
        imageAlt: "Dark backdrop for paid social creative testing",
        vignetteTag: "Creative · Audiences · Pixels",
      },
      {
        title: "Weekly creative & quality decisions",
        body: "Pause weak angles early and scale creative that produces sales conversations rather than cheap, unresponsive clicks.",
        artifact: "Weekly creative & quality log",
        image: "/pillars/meta-ads-management-3.webp",
        imageAlt: "Weekly creative testing board marking scaling, paused and testing angles",
        vignetteTag: "WEEKLY TESTS",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Should we use native lead forms or send traffic to our website?",
        "Native forms reduce friction on mobile, while website landing pages qualify better for complex B2B offers. We test both against actual close rates.",
      ],
      [
        "Can Nobizara produce the video and static ads too?",
        "Yes. Our Creative & Production team pairs directly with paid social so creative refreshes never stall.",
      ],
    ],
  },
  seo: {
    badge: "Technical SEO · Answer-Engine Visibility",
    ctaLabel: "Plan your SEO & GEO",
    deliverables: [
      {
        title: "Technical indexing & query audit",
        body: "Fix crawl bottlenecks, duplicate paths, slow mobile templates, and missing structured data holding back high-intent rankings.",
        artifact: "Technical SEO & schema audit",
        image: "/pillars/seo-1.webp",
        imageAlt: "Technical SEO audit showing crawlable pages, valid schema and clean canonicals",
        overlayKind: "none",
      },
      {
        title: "Decision-stage topic clusters",
        body: "Build clear comparison guides, service pages, and internal link paths around the real questions buyers research before enquiring.",
        artifact: "Content & internal link architecture",
        image: "/pillars/seo-2.webp",
        imageAlt: "Dark backdrop representing topic clusters and schema links",
        vignetteTag: "Clusters · Links · Schema",
      },
      {
        title: "Enquiry & visibility reporting",
        body: "Track non-brand search impressions, landing page conversions, and answer-system citations over time without vanity fluff.",
        artifact: "Search & conversion scorecard",
        image: "/pillars/seo-3.webp",
        imageAlt: "Dual trend chart tracking non-brand search clicks and AI answer citations",
        vignetteTag: "SEARCH · GEO",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "What is GEO (Generative Engine Optimisation)?",
        "Structuring verifiable facts, clear definitions, comparisons, and Schema.org markup so AI answer engines can accurately understand and cite your expertise.",
      ],
      [
        "How long before SEO changes affect enquiries?",
        "Technical fixes and internal linking improve crawl clarity quickly, while competitive commercial rankings typically compound over three to six months.",
      ],
    ],
  },
  "lead-generation": {
    badge: "B2B Pipeline · Qualification & CRM",
    ctaLabel: "Build your lead engine",
    deliverables: [
      {
        title: "ICP & offer definition",
        body: "Agree the exact territory, budget floor, and urgency signals that separate a serious enquiry from time-wasting traffic.",
        artifact: "Qualified lead definition & offer",
        image: "/pillars/lead-generation-1.webp",
        imageAlt: "ICP qualification criteria card checking region, scope, timeline and budget floor",
        overlayKind: "none",
      },
      {
        title: "Landing page & qualification flow",
        body: "Focused conversion pages and smart multi-step forms that gather context sales needs without scaring off good buyers.",
        artifact: "Conversion page & nurture flow",
        image: "/pillars/lead-generation-2.webp",
        imageAlt: "Dark backdrop for qualification forms and CRM nurture",
        vignetteTag: "Forms · Nurture · CRM",
      },
      {
        title: "Source-to-close attribution",
        body: "Connect every accepted meeting and proposal back to its originating channel so marketing spend follows real revenue.",
        artifact: "CRM pipeline & source report",
        image: "/pillars/lead-generation-3.webp",
        imageAlt: "Source-to-close attribution pipeline linking channels to qualified revenue",
        vignetteTag: "QUALIFIED PIPELINE",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "How do you stop unqualified enquiries flooding our sales team?",
        "By adding purposeful qualifying questions—such as service region, project scope, or timeline—and routing out-of-area requests automatically.",
      ],
      [
        "Can you set up automated email or WhatsApp follow-up?",
        "Yes, with permission-based opt-ins and automatic stop rules the moment a prospect books or replies to a rep.",
      ],
    ],
  },
  "conversion-optimisation": {
    badge: "CRO · Funnel & Checkout Testing",
    ctaLabel: "Audit conversion leaks",
    deliverables: [
      {
        title: "Funnel telemetry & drop-off audit",
        body: "Separate landing page views, form starts, field errors, and checkout steps to see the exact point where buyers abandon.",
        artifact: "Funnel leak & error report",
        image: "/pillars/conversion-optimisation-1.webp",
        imageAlt: "Four-step conversion funnel diagram pinpointing form drop-off leak",
        overlayKind: "none",
      },
      {
        title: "Prioritised experiment backlog",
        body: "Focused hypotheses ranked by effort and impact—testing clearer delivery pricing, proof placement, or form sequencing.",
        artifact: "Experiment specs & prototypes",
        image: "/pillars/conversion-optimisation-2.webp",
        imageAlt: "Dark backdrop for conversion experiment specifications",
        vignetteTag: "Hypotheses · UX · Tests",
      },
      {
        title: "Result verification & rollout",
        body: "Measure changes against completed orders and sales-accepted leads, not micro-clicks, before shipping winners permanently.",
        artifact: "Test readout & UI implementation",
        image: "/pillars/conversion-optimisation-3.webp",
        imageAlt: "Experiment lift chart comparing completed orders between control and variant",
        vignetteTag: "VERIFIED LIFT",
        overlayKind: "chip",
      },
    ],
    extraFaqs: [
      [
        "Do we need huge traffic for conversion optimisation to work?",
        "No. Lower-traffic B2B sites benefit massively from qualitative session review, error logging, and fixing obvious UX friction.",
      ],
      [
        "Do you implement the winning UI changes too?",
        "Yes. Because our designers and Next.js engineers work together, approved improvements ship cleanly into production.",
      ],
    ],
  },
};

export function getSubServiceFAQs(sub: {
  slug: string;
  q: string;
  a: string;
}): [string, string][] {
  const extra = subServiceExtras[sub.slug];
  const quoteFaq: [string, string] = [
    "How do we get a quote?",
    "Share your goals, current setup and preferred launch date. We’ll outline the scope, milestones and costs for your review before work starts.",
  ];
  return [
    [sub.q, sub.a],
    ...(extra?.extraFaqs ?? []),
    quoteFaq,
  ];
}
