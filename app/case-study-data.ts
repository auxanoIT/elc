import { reels } from "./reels";
import { closingFilms, poster } from "./closing-media";

export type CaseStudyIcon =
  | "activity"
  | "cpu"
  | "database"
  | "fileSearch"
  | "gitBranch"
  | "layers"
  | "lock"
  | "network"
  | "shieldCheck"
  | "wrench"
  | "compass"
  | "creditCard"
  | "eye"
  | "flame"
  | "globe"
  | "laptop"
  | "palette"
  | "server"
  | "sliders"
  | "sparkles"
  | "sun"
  | "target"
  | "users"
  | "zap"
  | "checkCircle";

export type ImpactStatus = "Delivered" | "Capability" | "Target";

export type CaseStudyMetric = {
  figure: string;
  label: string;
  note: string;
  kind: ImpactStatus;
};

export type CaseStudyChallenge = {
  num: string;
  title: string;
  body: string;
};

export type CaseStudyInsight = {
  title: string;
  body: string;
};

export type CaseStudyStrategyStep = {
  num: string;
  title: string;
  body: string;
};

export type CaseStudyGalleryView = {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  businessReason: string;
  videoSrc?: string;
  portrait?: boolean;
};

export type CaseStudySwatch = {
  name: string;
  hex: string;
  role: string;
};

export type CaseStudyPrinciple = {
  icon: CaseStudyIcon;
  text: string;
};

export type CaseStudyJourneyStage = {
  step: string;
  stage: string;
  mindset: string;
  uxDecision: string;
  frictionRemoved: string;
};

export type CaseStudyTechStandard = {
  title: string;
  detail: string;
};

export type CaseStudyTransformationRow = {
  dimension: string;
  before: string;
  after: string;
};

export type CaseStudyOutcome = {
  category: string;
  status: ImpactStatus;
  title: string;
  detail: string;
};

export type CaseStudyTestimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export type CaseStudySpec = {
  practice: string;
  serviceName: string;
  serviceSlug: string;
  clientIndustry: string;
  engagementType: string;
  markets: string;
  heroHeadline: string;
  heroVideo?: {
    src: string;
    poster: string;
  };
  desktopImage: string;
  desktopAlt: string;
  mobileImage: string;
  mobileAlt: string;
  metrics: readonly [
    CaseStudyMetric,
    CaseStudyMetric,
    CaseStudyMetric,
    CaseStudyMetric,
  ];
  overview: {
    summary: string;
    mandate: string;
    scopeLabel: string;
    scopeValue: string;
  };
  challengesHeading: string;
  challenges: readonly CaseStudyChallenge[];
  research: {
    heading: string;
    insights: readonly CaseStudyInsight[];
    inflectionQuote: string;
    inflectionAttribution: string;
  };
  strategyHeading: string;
  strategy: readonly [
    CaseStudyStrategyStep,
    CaseStudyStrategyStep,
    CaseStudyStrategyStep,
    CaseStudyStrategyStep,
  ];
  solutionHeading: string;
  galleryViews: readonly [
    CaseStudyGalleryView,
    CaseStudyGalleryView,
    CaseStudyGalleryView,
  ];
  designSystem: {
    heading: string;
    rationale: string;
    swatches: readonly CaseStudySwatch[];
    typeSpecimen: {
      family: string;
      sample: string;
      meta: string;
    };
    principles: readonly CaseStudyPrinciple[];
  };
  journeyHeading: string;
  journey: readonly [
    CaseStudyJourneyStage,
    CaseStudyJourneyStage,
    CaseStudyJourneyStage,
    CaseStudyJourneyStage,
  ];
  technology: {
    heading: string;
    summary: string;
    stack: readonly string[];
    standards: readonly CaseStudyTechStandard[];
  };
  transformationHeading: string;
  transformation: readonly CaseStudyTransformationRow[];
  outcomesHeading: string;
  outcomes: readonly [
    CaseStudyOutcome,
    CaseStudyOutcome,
    CaseStudyOutcome,
    CaseStudyOutcome,
  ];
  testimonial?: CaseStudyTestimonial;
  closeLine1: string;
  closeLine2: string;
  closeSub: string;
  ctaLabel: string;
  exploreLabel: string;
};

export const caseStudySpecs: Record<string, CaseStudySpec> = {
  energychain: {
    practice: "Artificial Intelligence",
    serviceName: "Custom AI development",
    serviceSlug: "custom-ai-development",
    clientIndustry: "Energy Technology & AI Infrastructure",
    engagementType: "Python SDK, Control Layer & Product UX",
    markets: "Distributed Energy & Multi-Site Fleets",
    heroHeadline:
      "Deterministic AI infrastructure that makes energy telemetry safe to reason over.",
    desktopImage: "/work/energychain.webp",
    desktopAlt: "EnergyChain desktop engine interface and Context Tools Control data flow",
    mobileImage: "/work/energychain-mobile.webp",
    mobileAlt: "EnergyChain mobile documentation and workflow view",
    metrics: [
      {
        figure: "18",
        label: "Typed calculation tools",
        note: "Permission-enforced Python contracts for runtime, SoC, and fleet math.",
        kind: "Delivered",
      },
      {
        figure: "6",
        label: "LLM providers supported",
        note: "Unified Model Gateway avoiding vendor lock-in across cloud and local models.",
        kind: "Capability",
      },
      {
        figure: "0",
        label: "Raw LLM guesses on math",
        note: "Every reading normalises before calculations execute outside the prompt.",
        kind: "Delivered",
      },
      {
        figure: "100%",
        label: "Read-only default posture",
        note: "Physical write or control actions stay gated behind human approval workflows.",
        kind: "Capability",
      },
    ],
    overview: {
      summary:
        "Energy teams building AI products face an unforgiving constraint: a confident hallucination in battery runtime, state-of-charge, or cost calculation does not just annoy a user—it erodes operational trust and risks physical assets. EnergyChain was architected as a local-first Python SDK and control layer that cleanly separates deterministic energy engineering from bounded language-model reasoning.",
      mandate:
        "Design both the core platform architecture and the product communication experience so engineering leaders, founders, and grid operators immediately trust how telemetry is normalised, queried, audited, and governed before deploying multi-site AI workflows.",
      scopeLabel: "Core architecture",
      scopeValue: "Python SDK · EnGraph · SQLite FTS5 · 6-provider Model Gateway",
    },
    challengesHeading: "Why conventional AI wrappers fail in energy operations.",
    challenges: [
      {
        num: "01",
        title: "Fragmented telemetry and conflicting unit schemas",
        body: "Inverters, battery management systems, and smart meters emit inconsistent units, skewed timestamps, and stale intervals that break naive prompt pipelines.",
      },
      {
        num: "02",
        title: "Hallucinated calculations eroding operator credibility",
        body: "Passing raw sensor streams directly to an LLM invites fabricated runtime estimates, silent rounding errors, and unverifiable cost recommendations.",
      },
      {
        num: "03",
        title: "Unsafe direct coupling between AI reasoning and site controls",
        body: "Enterprise operators will not approve autonomous tooling that lacks principal-scoped authorization, audit checkpoints, and mandatory human sign-off.",
      },
      {
        num: "04",
        title: "High switching costs and single-model vendor lock-in",
        body: "Rebuilding connectors, memory stores, and retrieval pipelines every time a better or lower-cost model ships slows product velocity across engineering teams.",
      },
    ],
    research: {
      heading: "What engineering and operations buyers actually need to trust AI.",
      insights: [
        {
          title: "Determinism before fluency",
          body: "Operators trust a system that admits a reading is stale or missing far more than one that produces a polished estimate from incomplete telemetry.",
        },
        {
          title: "Provenance closes the review loop",
          body: "Engineers reviewing an anomaly summary expect page-level and row-level references back to PDFs, spreadsheets, and time-series logs—not black-box citations.",
        },
        {
          title: "Governance must be structural, not prompt-based",
          body: "System prompts alone cannot enforce safety; permission checks and read-only defaults have to live in typed code boundaries that execute before any model call.",
        },
      ],
      inflectionQuote:
        "The breakthrough was separating what software already knows how to calculate from what a language model should be allowed to explain.",
      inflectionAttribution: "Core architectural principle · Context, Tools & Control",
    },
    strategyHeading: "Four architectural decisions built for production trust.",
    strategy: [
      {
        num: "01",
        title: "Typed domain contracts",
        body: "Normalise every asset into strict EnergySite, EnergyAsset, and Reading objects so downstream tools never parse ambiguous raw payloads.",
      },
      {
        num: "02",
        title: "Bounded tool execution",
        body: "Expose 18 calculation and fleet-snapshot tools behind schema validation and principal authorization—keeping arithmetic strictly deterministic.",
      },
      {
        num: "03",
        title: "Local-first memory & FTS5 docs",
        body: "Store time-series history, operational episodes, and indexed PDF/DOCX/CSV/XLSX manuals inside isolated SQLite scopes with provenance metadata.",
      },
      {
        num: "04",
        title: "Checkpointed human governance",
        body: "Coordinate multi-step plans through EnGraph workflows backed by SQLite checkpoints, defaulting to read-only inspection until approved.",
      },
    ],
    solutionHeading: "Digital solution and implementation.",
    galleryViews: [
      {
        id: "engine",
        label: "Engine & Data Flow",
        src: "/work/energychain.webp",
        alt: "EnergyChain engine overview and Context Tools Control data flow diagram",
        caption:
          "Unified Context, Tools, and Control pipeline connecting inverter telemetry, approved APIs, and local storage into one governed layer.",
        businessReason:
          "Shortens enterprise security reviews by making data boundaries, normalization rules, and authorization checks legible in a single architectural view.",
      },
      {
        id: "lifecycle",
        label: "Lifecycle & EnGraph",
        src: "/work/energychain-lifecycle.webp",
        alt: "EnergyChain six-stage prototype to production lifecycle and EnGraph diagram",
        caption:
          "Six-stage prototype-to-production workflow illustrating EnGraph model-to-tool loops, checkpoints, and human approval boundaries.",
        businessReason:
          "Gives CTOs and operations leads confidence that pilots can graduate into auditable multi-site deployments without a ground-up rewrite.",
      },
      {
        id: "sdk",
        label: "Developer SDK Pattern",
        src: "/work/energychain-code.webp",
        alt: "EnergyChain Python SDK pattern for connecting, normalizing, and reviewing energy insights",
        caption:
          "Idiomatic Python API allowing teams to connect sources, normalise telemetry, invoke bounded tools, and route recommendations for review.",
        businessReason:
          "Lowers adoption friction for internal engineering teams, reducing time from initial evaluation to working site-level prototype.",
      },
    ],
    designSystem: {
      heading: "Technical precision translated into an executive visual language.",
      rationale:
        "High-contrast obsidian surfaces communicate infrastructure reliability while electric cyan highlights live data pathways and signal orange marks governance boundaries and human approvals.",
      swatches: [
        { name: "Obsidian Base", hex: "#0B1220", role: "Primary canvas" },
        { name: "Deep Slate", hex: "#111C30", role: "Architecture panels" },
        { name: "Electric Cyan", hex: "#38BDF8", role: "Telemetry & data flow" },
        { name: "Signal Orange", hex: "#FF6B35", role: "Approval gates & CTAs" },
      ],
      typeSpecimen: {
        family: "DM Sans Variable · Tight Display",
        sample: "Measured is not estimated.",
        meta: "Paired with crisp monospaced code identifiers for contracts, tool names, and provenance markers.",
      },
      principles: [
        { icon: "activity", text: "Measured is not estimated" },
        { icon: "layers", text: "Tools are typed contracts" },
        { icon: "lock", text: "Authorization precedes execution" },
      ],
    },
    journeyHeading: "How a team moves from messy data to approved action.",
    journey: [
      {
        step: "01",
        stage: "Connect & Normalise",
        mindset: "Engineering teams need raw feeds structured without fragile glue scripts.",
        uxDecision: "Typed EnergySite, EnergyAsset, and Reading contracts with explicit unit conversion.",
        frictionRemoved: "Eliminates silent timestamp skew and conflicting kW/kWh/W unit bugs before reasoning starts.",
      },
      {
        step: "02",
        stage: "Ground Context",
        mindset: "Analysts ask questions that span live telemetry plus PDF manuals and tariff sheets.",
        uxDecision: "Isolated SQLite time-series store paired with local FTS5 indexing across six document formats.",
        frictionRemoved: "Prevents ungrounded answers by attaching exact page and row provenance to every retrieved fact.",
      },
      {
        step: "03",
        stage: "Execute Bounded Tools",
        mindset: "Operations leads demand repeatable runtime, cost, and fleet calculations.",
        uxDecision: "18 permission-enforced Python tools invoked through a swappable 6-provider Model Gateway.",
        frictionRemoved: "Removes arithmetic hallucinations and shields products from single-provider model lock-in.",
      },
      {
        step: "04",
        stage: "Approve & Audit",
        mindset: "Site directors will not delegate physical controls without accountability.",
        uxDecision: "EnGraph checkpointed plans defaulting to read-only with explicit principal sign-off gates.",
        frictionRemoved: "Replaces risky autonomous writes with traceable human-in-the-loop execution records.",
      },
    ],
    technology: {
      heading: "Technology, governance and performance architecture.",
      summary:
        "Built local-first so regulated energy teams can inspect, test, and run deterministic workflows close to their data before exposing cloud endpoints.",
      stack: [
        "Python SDK",
        "EnGraph Workflows",
        "SQLite Time-Series",
        "FTS5 Document Index",
        "6-Provider Model Gateway",
        "Typed Schema Contracts",
        "Principal RBAC",
        "Human Approval Gates",
      ],
      standards: [
        {
          title: "Zero-trust tool gating",
          detail: "Every tool invocation validates principal permissions and site scope prior to executing.",
        },
        {
          title: "Explicit staleness surfacing",
          detail: "Missing or delayed meter readings are flagged plainly instead of silently interpolated.",
        },
        {
          title: "Multi-provider portability",
          detail: "Switch cleanly between OpenAI, Anthropic, Gemini, Hugging Face, local Ollama, and compatible APIs.",
        },
        {
          title: "Checkpointed auditability",
          detail: "Multi-step plans persist state against principal, site, and execution plan identifiers.",
        },
      ],
    },
    transformationHeading: "Before and after: architectural transformation.",
    transformation: [
      {
        dimension: "Calculation reliability",
        before: "Raw LLM prompts guessing runtime, cost, and battery state-of-charge from text blobs.",
        after: "18 typed Python tools executing deterministic math on normalised readings.",
      },
      {
        dimension: "Document & site context",
        before: "Unscoped paste-ins of manuals and CSV exports with zero traceability.",
        after: "Local SQLite time-series and FTS5 document index returning page and row provenance.",
      },
      {
        dimension: "Model vendor flexibility",
        before: "Connectors, memory, and prompts tightly coupled to a single AI provider.",
        after: "Unified 6-provider Model Gateway supporting cloud and local inference interchangeably.",
      },
      {
        dimension: "Operational safety",
        before: "Implicit execution risk with prompt-only instructions preventing bad actions.",
        after: "Read-only default posture with EnGraph checkpoints and explicit human approval gates.",
      },
    ],
    outcomesHeading: "Measurable deliverables and strategic impact.",
    outcomes: [
      {
        category: "Operational reliability",
        status: "Delivered",
        title: "Deterministic calculation boundary",
        detail: "18 permission-enforced tools isolate battery, cost, and fleet math from probabilistic text generation.",
      },
      {
        category: "Competitive differentiation",
        status: "Capability",
        title: "Portable 6-provider Model Gateway",
        detail: "Enables teams to adopt faster, cheaper, or private on-prem models without rewriting site integrations.",
      },
      {
        category: "Enterprise trust",
        status: "Delivered",
        title: "Provenance-backed evidence trail",
        detail: "Combines SQLite episodic memory with FTS5 indexing so every recommendation links to source data.",
      },
      {
        category: "Long-term scalability",
        status: "Capability",
        title: "Multi-site fleet authorization",
        detail: "Checkpointed EnGraph workflows verify principal permissions across every managed site by design.",
      },
    ],
    closeLine1: "Building a custom",
    closeLine2: "AI platform",
    closeSub:
      "Bring us your domain constraints, messy data sources, and approval requirements. We architect AI systems built for real operational trust.",
    ctaLabel: "Discuss a Custom AI project",
    exploreLabel: "Explore Custom AI development",
  },

  ist: {
    practice: "Digital & Technology",
    serviceName: "Enterprise websites",
    serviceSlug: "enterprise-websites",
    clientIndustry: "Solar Power & Enterprise IT Infrastructure",
    engagementType: "Digital Strategy, UX Architecture & Web Platform",
    markets: "Nigeria · Residential, Commercial & Institutional",
    heroHeadline:
      "Transforming a technical brochure into an intent-driven lead qualification engine.",
    desktopImage: "/work/ist.webp",
    desktopAlt: "Integrated Solutions Technology desktop hero interface with intent prompts",
    mobileImage: "/work/ist-mobile.webp",
    mobileAlt: "Integrated Solutions Technology mobile homepage experience",
    metrics: [
      {
        figure: "6",
        label: "Solution verticals united",
        note: "Solar power, backup energy, cabling, servers, security, and managed IT.",
        kind: "Delivered",
      },
      {
        figure: "38+",
        label: "Structured service pages",
        note: "SEO-ready landing architecture built for commercial and residential search intent.",
        kind: "Delivered",
      },
      {
        figure: "3",
        label: "Steps to qualify leads",
        note: "Captures energy goal, spend band, and payment preference directly from the hero.",
        kind: "Capability",
      },
      {
        figure: "14",
        label: "Filterable real projects",
        note: "Hospitals, offices, and estates documented with authentic kVA and battery specs.",
        kind: "Delivered",
      },
    ],
    overview: {
      summary:
        "Integrated Solutions Technology (IST) brings nine years of execution across 219+ projects and 134 clients spanning solar power, backup systems, structured cabling, and enterprise IT. Yet its digital challenge mirrors many mature engineering firms: serving both a homeowner replacing a generator and a hospital or enterprise IT team inside a single coherent website without drowning either buyer in jargon.",
      mandate:
        "Reposition IST as a unified energy-and-IT partner, route visitors by immediate buying intent before technical specs appear, demystify solar instalment financing, and convert passive browsers into structured, sales-ready sizing enquiries.",
      scopeLabel: "Verified company proof",
      scopeValue: "Ikeja, Lagos · 9 yrs · 219+ projects · 134 clients · 24/7 support available",
    },
    challengesHeading: "Commercial friction slowing down power and IT enquiries.",
    challenges: [
      {
        num: "01",
        title: "Complex dual offering creating instant visitor confusion",
        body: "Blending solar inverters, battery storage, data centres, and networking in generic menus obscures scope for buyers who arrive with one urgent problem.",
      },
      {
        num: "02",
        title: "Unqualified quote requests wasting engineering sales time",
        body: "Standard contact forms collect names and vague notes without monthly electricity spend, load priorities, or financing preference—forcing slow discovery calls.",
      },
      {
        num: "03",
        title: "Buyer hesitation around installation timelines and capital outlay",
        body: "Commercial and residential prospects delay committing when project stages, hybrid generator integration, and instalment payment terms feel opaque.",
      },
      {
        num: "04",
        title: "Under-leveraged track record buried outside the buying journey",
        body: "Institutional work across hospitals, offices, and estates only builds trust when paired with filterable sector proof and transparent equipment specs.",
      },
    ],
    research: {
      heading: "What Nigerian energy and IT buyers decide before requesting a site visit.",
      insights: [
        {
          title: "Buyers think in outcomes, not kVA ratings",
          body: "Most prospects open the page wanting solar backup, lower electricity bills, or dependable power control—not a catalogue of inverter model numbers.",
        },
        {
          title: "Process clarity reduces perceived deployment risk",
          body: "Seeing every step from initial assessment and engineering design through installation, testing, handover, and support reassures procurement teams early.",
        },
        {
          title: "Upfront financing mechanics filter serious intent",
          body: "Clearly stating the 30–40% contribution, 4% flat monthly structure, and settlement-before-install policy prevents late-stage surprises during sales calls.",
        },
      ],
      inflectionQuote:
        "Start every session by asking what needs to stay on—then let architecture, financing terms, and real Nigerian proof carry the buyer to a qualified survey.",
      inflectionAttribution: "Strategic positioning thesis · Integrated Solutions Technology",
    },
    strategyHeading: "A four-pillar digital growth architecture.",
    strategy: [
      {
        num: "01",
        title: "Intent-first hero triage",
        body: "Three plain-English hero prompts open a 3-step qualifier separating under ₦500k and ₦500k+/mo electricity spend alongside full or instalment payment preferences.",
      },
      {
        num: "02",
        title: "6-vertical information architecture",
        body: "Organises 38+ structured service pages, 5 audience segments, and 17 industry pathways so SEO searchers land directly on relevant engineering scope.",
      },
      {
        num: "03",
        title: "Transparent delivery & financing",
        body: "Pairs an interactive 6-stage delivery stepper (01 Assess → 06 Support) with unambiguous instalment financing terms and a 12-item Nigeria-specific FAQ.",
      },
      {
        num: "04",
        title: "Specification-backed proof",
        body: "Showcases 14 filterable deployments—including CIHP, PiggyTech, Ernneka’s, two Kaduna hospitals, Auxano Office, and estates—with real kVA/lithium/wet-cell data.",
      },
    ],
    solutionHeading: "Digital solution and implementation.",
    galleryViews: [
      {
        id: "hero",
        label: "Hero & Intent Triage",
        src: "/work/ist-hero.webp",
        alt: "Integrated Solutions Technology hero section with solar energy headline and intent buttons",
        caption:
          "Plain-English hero prompts (“Solar Powered inverter system”, “cheaper electricity”, “control my power”) launching a 3-step qualifier.",
        businessReason:
          "Replaces cold contact forms with structured intake so sales opens every conversation already knowing budget band and payment model.",
      },
      {
        id: "solutions",
        label: "6-Vertical Switcher",
        src: "/work/ist-solutions.webp",
        alt: "Integrated Solutions Technology interactive solution switcher showing Solar Energy and IT verticals",
        caption:
          "Interactive capability architecture unifying renewable energy, structured cabling, hardware, and data-centre engineering.",
        businessReason:
          "Cross-sells enterprise IT capabilities to energy buyers—and solar resilience to IT clients—without fragmenting navigation.",
      },
      {
        id: "cases",
        label: "Filterable Case Studies",
        src: "/work/ist-cases.webp",
        alt: "Integrated Solutions Technology case studies directory with institutional and commercial projects",
        caption:
          "14 real Nigerian installations filterable by sector and grounded in documented inverter, battery, and load specifications.",
        businessReason:
          "Provides immediate institutional credibility for hospital, corporate, and estate decision-makers evaluating contractor capability.",
      },
    ],
    designSystem: {
      heading: "Industrial authority balanced with approachable residential clarity.",
      rationale:
        "Deep engineering navy anchors enterprise trust while warm solar orange directs attention cleanly to qualification triggers, key proof figures, and primary enquiry paths.",
      swatches: [
        { name: "Deep Navy", hex: "#07273C", role: "Institutional authority" },
        { name: "Solar Orange", hex: "#F58220", role: "Intent CTAs & highlights" },
        { name: "Warm Off-White", hex: "#FAF8F5", role: "Readable editorial canvas" },
        { name: "Dark Ink", hex: "#111827", role: "High-contrast body text" },
      ],
      typeSpecimen: {
        family: "Modern Geometric Sans",
        sample: "Power planning starts with what needs to stay on.",
        meta: "Hierarchy engineered to keep dense technical specs scannable on mobile networks.",
      },
      principles: [
        { icon: "zap", text: "Intent before technical specs" },
        { icon: "layers", text: "Energy and IT under one partner" },
        { icon: "checkCircle", text: "Transparent project sequencing" },
      ],
    },
    journeyHeading: "Guiding a buyer from power frustration to qualified site survey.",
    journey: [
      {
        step: "01",
        stage: "Declare Intent",
        mindset: "Visitor arrives tired of generator costs or planning a critical IT buildout.",
        uxDecision: "Three outcome-driven hero buttons opening a focused 3-step energy qualifier.",
        frictionRemoved: "Eliminates hunting through engineering jargon just to figure out which service applies.",
      },
      {
        step: "02",
        stage: "Qualify Fit & Budget",
        mindset: "Buyer wants to know if IST serves their property scale and payment timeline.",
        uxDecision: "Spend-band toggle (under ₦500k vs ₦500k+/mo) paired with clear full-payment or instalment rules.",
        frictionRemoved: "Filters unrealistic expectations early while protecting sales engineers from blind discovery calls.",
      },
      {
        step: "03",
        stage: "Verify Delivery Process",
        mindset: "Decision-maker worries about messy cabling, delays, or unmaintained systems.",
        uxDecision: "Interactive 6-stage stepper (01 Assess → 06 Support) plus 12 local FAQ answers.",
        frictionRemoved: "Addresses rainy-season output, AC loads, and generator integration questions upfront.",
      },
      {
        step: "04",
        stage: "Validate With Proof",
        mindset: "Buyer seeks evidence in comparable Nigerian buildings before booking.",
        uxDecision: "14 filterable case studies showing real hospital, office, and estate specs.",
        frictionRemoved: "Replaces vague testimonials with auditable kVA and battery architecture records.",
      },
    ],
    technology: {
      heading: "Structured for organic discovery and fast mobile conversion.",
      summary:
        "Architected to serve 38+ specialised search entry points while keeping interactive switching and qualification fast across real Nigerian mobile connections.",
      stack: [
        "Intent Qualifier Flow",
        "38+ Service Architecture",
        "Interactive 6-Stage Stepper",
        "Filterable Project Directory",
        "17 Industry Routes",
        "Local FAQ Accordion",
        "Financing Clarity Flow",
        "SEO-Ready Hierarchy",
      ],
      standards: [
        {
          title: "Search-aligned page depth",
          detail: "Dedicated URLs capture high-intent queries across both renewable power and enterprise IT.",
        },
        {
          title: "Structured lead intake",
          detail: "Sales receives goal, spend band, and payment preference rather than blank enquiry notes.",
        },
        {
          title: "Candid local answers",
          detail: "FAQ resolves real Nigerian operating conditions including hybrid generator pairing and scaling.",
        },
        {
          title: "Mobile-first scannability",
          detail: "Clear typographic hierarchy and touch-friendly steppers built for executive browsing on phones.",
        },
      ],
    },
    transformationHeading: "Before and after: digital transformation.",
    transformation: [
      {
        dimension: "Lead intake quality",
        before: "Generic contact forms missing electricity spend, backup goal, or payment readiness.",
        after: "3-step hero qualifier pre-capturing intent, monthly band (under ₦500k / ₦500k+), and payment mode.",
      },
      {
        dimension: "Service discoverability",
        before: "Energy and IT capabilities competing for attention inside dense technical lists.",
        after: "6 solution verticals, 38+ structured service pages, 5 audiences, and 17 industry routes.",
      },
      {
        dimension: "Buyer trust & objections",
        before: "Unexplained project stages and vague claims raising buyer caution.",
        after: "6-stage interactive delivery stepper, explicit financing terms, and 12 Nigeria-specific FAQs.",
      },
      {
        dimension: "Portfolio credibility",
        before: "Static project highlights disconnected from technical procurement criteria.",
        after: "14 filterable real deployments with authentic kVA, lithium, and wet-cell specifications.",
      },
    ],
    outcomesHeading: "Strategic outcomes and conversion readiness.",
    outcomes: [
      {
        category: "Qualified lead generation",
        status: "Delivered",
        title: "Pre-qualified sales pipeline",
        detail: "Every hero-initiated enquiry delivers spend band, goal, and financing preference before the first call.",
      },
      {
        category: "Organic search visibility",
        status: "Capability",
        title: "38+ SEO-structured landing pages",
        detail: "Expands discoverability across both residential solar demand and enterprise IT infrastructure searches.",
      },
      {
        category: "Customer trust",
        status: "Delivered",
        title: "Auditable Nigerian deployment proof",
        detail: "14 documented installations across healthcare, corporate, and estate sites build instant credibility.",
      },
      {
        category: "Shorter sales cycles",
        status: "Target",
        title: "Faster survey-to-proposal turnaround",
        detail: "Upfront financing rules and local FAQs are designed to cut repetitive pre-sale qualification calls.",
      },
    ],
    closeLine1: "Planning an enterprise",
    closeLine2: "service website",
    closeSub:
      "Turn complex engineering or multi-vertical capabilities into a structured digital platform that qualifies buyers before your team picks up the phone.",
    ctaLabel: "Discuss an enterprise website",
    exploreLabel: "Explore Enterprise websites",
  },

  itshop: {
    practice: "Digital & Technology",
    serviceName: "E-commerce development",
    serviceSlug: "ecommerce-development",
    clientIndustry: "IT Equipment Rental & Pre-Owned Hardware",
    engagementType: "Rental E-Commerce UX, Pricing & KYC Flow",
    markets: "Ikeja, Lagos · Individuals, Events, Exams & Corporates",
    heroHeadline:
      "Replacing multi-day quote emails with a trusted, self-serve hardware rental storefront.",
    desktopImage: "/work/itshop.webp",
    desktopAlt: "ITShop Rentals desktop storefront hero with single and bulk rental entry points",
    mobileImage: "/work/itshop-mobile.webp",
    mobileAlt: "ITShop Rentals mobile storefront interface",
    metrics: [
      {
        figure: "0",
        label: "Logins required to book",
        note: "5-step guest checkout captures KYC and Paystack payment without forced accounts.",
        kind: "Delivered",
      },
      {
        figure: "15%",
        label: "Max bulk tier discount",
        note: "Automatic pricing incentive for 10+ unit bookings with a shorter 2-day minimum.",
        kind: "Capability",
      },
      {
        figure: "5",
        label: "Step verified guest checkout",
        note: "Adapts dynamically between 11-digit NIN and corporate RC verification.",
        kind: "Delivered",
      },
      {
        figure: "90-day",
        label: "Companion store warranty",
        note: "Connects short-term rentals directly to outright pre-owned laptop purchases.",
        kind: "Capability",
      },
    ],
    overview: {
      summary:
        "ITShop Rentals operates in a demanding Nigerian B2B and individual market—serving exam centres, corporate trainings, conferences, and professionals needing dependable laptops on tight deadlines. Renting high-value hardware online demands two things that rarely coexist smoothly: frictionless upfront pricing and airtight identity verification.",
      mandate:
        "Transform manual spreadsheet-and-email quote workflows into a disciplined digital storefront featuring real-time date-based Naira estimates, visible stock counts, adaptive individual/corporate KYC, Paystack checkout, and transparent post-order review gates.",
      scopeLabel: "Live catalog architecture",
      scopeValue: "Dell Latitude rental tiers · Request-only AV/networking · Pre-owned shop",
    },
    challengesHeading: "Why manual equipment rental websites lose urgent bookings.",
    challenges: [
      {
        num: "01",
        title: "Opaque pricing causing drop-off during urgent planning",
        body: "Event organisers and exam coordinators cannot wait days for a PDF quote simply to check what 10 or 20 laptops cost for a fixed date window.",
      },
      {
        num: "02",
        title: "Risk management friction stalling checkout completion",
        body: "High-value hardware requires identity and corporate verification—yet rigid account walls and off-platform ID emails kill booking momentum.",
      },
      {
        num: "03",
        title: "Unclear distinction between instant stock and custom orders",
        body: "Promising unavailable projectors, networking gear, or workstation specs undermines trust when phase-one instant inventory focuses on laptops.",
      },
      {
        num: "04",
        title: "Manual post-booking tracking and return disputes",
        body: "Without documented return states, delivery-fee approvals, and security-deposit clarity, operational teams absorb avoidable billing and asset disputes.",
      },
    ],
    research: {
      heading: "Balancing buyer speed against high-value asset protection.",
      insights: [
        {
          title: "Price visibility builds immediate commercial confidence",
          body: "Showing exact daily, weekly, and monthly rates—such as ₦5,000/day, ₦31,500/wk, and ₦120,000/mo on Dell Latitude i5 units—lets buyers budget instantly.",
        },
        {
          title: "Individual and institutional buyers carry different proof",
          body: "Asking a corporate procurement lead for a personal NIN or an individual for an RC number introduces friction; verification must branch automatically.",
        },
        {
          title: "Honest review gates outperform fake instant promises",
          body: "Separating base rental payment via Paystack from admin confirmation of delivery fees and security deposits keeps terms transparent and accurate.",
        },
      ],
      inflectionQuote:
        "Speed earns the booking; structured KYC and transparent deposit rules protect every unit that leaves the warehouse.",
      inflectionAttribution: "Commerce design principle · ITShop Rentals",
    },
    strategyHeading: "Four product pillars engineered for rental conversion.",
    strategy: [
      {
        num: "01",
        title: "Instant date-based estimator",
        body: "Computes real Naira totals across Dell Latitude i5 (8GB/256GB, 24 units), i5 (16GB, 18 units), and i7 (16GB/512GB, 12 units) tiers with live unit rules.",
      },
      {
        num: "02",
        title: "Dual volume rule engine",
        body: "Applies a 7-day minimum for 1–9 units and unlocks a 2-day minimum with up to 15% bulk discount for 10+ unit corporate or exam orders.",
      },
      {
        num: "03",
        title: "Adaptive 5-step guest checkout",
        body: "Eliminates forced sign-up while dynamically collecting 11-digit NIN for Individuals or RC number plus representative details for Companies/Institutions.",
      },
      {
        num: "04",
        title: "End-to-end lifecycle discipline",
        body: "Pairs request-only networking/projector specs and Paystack settlement with checked-return states (returned, under inspection, cleared, damaged, lost).",
      },
    ],
    solutionHeading: "Digital solution and implementation.",
    galleryViews: [
      {
        id: "hero",
        label: "Storefront Hero",
        src: "/work/itshop-hero.webp",
        alt: "ITShop Rentals storefront hero with Rent a Laptop and Bulk rental actions",
        caption:
          "3-slide hero and 6 category labels directing single-unit renters, bulk event buyers, and special-spec requests cleanly.",
        businessReason:
          "Segments high-value bulk enquiries immediately from individual bookings while keeping instant laptop stock front and centre.",
      },
      {
        id: "estimator",
        label: "Live Cost Estimator",
        src: "/work/itshop-estimator.webp",
        alt: "ITShop Rentals interactive rental cost estimator showing 7-day duration and Naira pricing",
        caption:
          "Real-time duration calculator surfacing daily, weekly, monthly, and 10+ unit bulk discounts alongside visible unit counts.",
        businessReason:
          "Eliminates multi-day quote bottlenecks and converts curious event planners into budget-approved bookings.",
      },
      {
        id: "checkout",
        label: "5-Step Guest Checkout",
        src: "/work/itshop-checkout.webp",
        alt: "ITShop Rentals 5-step guest checkout with dynamic identity verification and order summary",
        caption:
          "Streamlined guest checkout integrating adaptive NIN/RC verification, Paystack payment, and clear delivery/deposit review notes.",
        businessReason:
          "Protects asset risk inside the checkout flow without forcing account creation or losing abandoned quote threads.",
      },
    ],
    designSystem: {
      heading: "Clean transactional clarity built to earn payment trust.",
      rationale:
        "Emerald green signals reliability and verified commerce, soft mint mist separates pricing summaries effortlessly, and near-black ink ensures Naira figures remain unmistakable on mobile screens.",
      swatches: [
        { name: "Emerald Green", hex: "#0F6B43", role: "Trust, CTAs & verified states" },
        { name: "Mint Mist", hex: "#F4F8F5", role: "Estimator & summary panels" },
        { name: "Crisp White", hex: "#FFFFFF", role: "Catalog & checkout canvas" },
        { name: "Near-Black", hex: "#111827", role: "Pricing & spec legibility" },
      ],
      typeSpecimen: {
        family: "Crisp Transactional Sans",
        sample: "₦5,000/day · ₦31,500/wk · ₦120,000/mo",
        meta: "Tabular numeric alignment makes comparing unit quantities, dates, and bulk savings effortless.",
      },
      principles: [
        { icon: "zap", text: "Prices visible before enquiry" },
        { icon: "lock", text: "KYC built right into checkout" },
        { icon: "shieldCheck", text: "Transparent delivery & deposit terms" },
      ],
    },
    journeyHeading: "From urgent event headcount to verified dispatch.",
    journey: [
      {
        step: "01",
        stage: "Select Tier & Use Case",
        mindset: "Organiser needs reliable laptops matching software specs for an exam or workshop.",
        uxDecision: "Clear Dell Latitude i5/i7 tiers with stock counts plus 7 Nigerian use-case pages.",
        frictionRemoved: "Replaces vague spec sheets with transparent available stock (24, 18, and 12 active units).",
      },
      {
        step: "02",
        stage: "Estimate Real Cost",
        mindset: "Buyer wants total Naira exposure for exact start and return dates right now.",
        uxDecision: "Live calculator enforcing 1–9 (7-day min) and 10+ (2-day min, up to 15% off) rules.",
        frictionRemoved: "Removes back-and-forth quote emails and unlocks instant internal budget sign-off.",
      },
      {
        step: "03",
        stage: "Verify & Pay as Guest",
        mindset: "User wants checkout speed without sacrificing receipt or corporate compliance.",
        uxDecision: "5-step guest flow switching between 11-digit NIN and RC/rep fields with Paystack.",
        frictionRemoved: "Avoids mandatory registration drop-off while collecting clean audit-ready identity data.",
      },
      {
        step: "04",
        stage: "Confirm & Check Return",
        mindset: "Operations and client both need clarity on delivery fees, deposit, and return condition.",
        uxDecision: "Admin review gate for fees/deposit plus 5 checked-return status milestones.",
        frictionRemoved: "Prevents surprise charges and documents asset condition consistently at handover.",
      },
    ],
    technology: {
      heading: "Engineered for real rental inventory and risk governance.",
      summary:
        "Designed to run phase-one active laptops seamlessly alongside request-only hardware lines and a companion outright pre-owned sales store.",
      stack: [
        "Date-Based Pricing Engine",
        "Tiered Bulk Discount Logic",
        "Adaptive NIN / RC KYC",
        "Paystack Payment Flow",
        "Guest Checkout State",
        "Special-Spec Intake",
        "Checked-Return Workflow",
        "7 Use-Case SEO Pages",
      ],
      standards: [
        {
          title: "Phase-one honesty",
          detail: "Only live laptop inventory supports instant booking; projectors and networking route to quote requests.",
        },
        {
          title: "Dynamic identity rules",
          detail: "Checkout enforces exact compliance fields per buyer type before payment proceeds.",
        },
        {
          title: "Dual revenue model",
          detail: "Cross-links short-term rentals with a pre-owned laptop storefront backed by a 90-day warranty.",
        },
        {
          title: "Documented asset lifecycle",
          detail: "Tracks every batch through returned, under inspection, cleared, damaged, or lost states.",
        },
      ],
    },
    transformationHeading: "Before and after: operational transformation.",
    transformation: [
      {
        dimension: "Pricing discovery",
        before: "Manual emails and phone calls to learn daily or bulk rental totals.",
        after: "Self-serve date-based Naira estimator applying 10+ unit bulk savings automatically.",
      },
      {
        dimension: "Checkout & verification",
        before: "Scattered ID attachments and bank transfers outside structured order records.",
        after: "5-step guest checkout with adaptive 11-digit NIN or RC/rep KYC and Paystack payment.",
      },
      {
        dimension: "Inventory accuracy",
        before: "Ambiguous stock expectations across standard laptops and specialist AV gear.",
        after: "Clear phase-one live unit counts plus a dedicated special-spec request workflow.",
      },
      {
        dimension: "Return accountability",
        before: "Ad-hoc tracking of delivery charges, security deposits, and post-event inspections.",
        after: "Separated admin fee/deposit review paired with 5 explicit checked-return statuses.",
      },
    ],
    outcomesHeading: "Measurable deliverables and commercial impact.",
    outcomes: [
      {
        category: "Conversion optimization",
        status: "Delivered",
        title: "Self-serve pricing to payment",
        detail: "Organisers calculate exact dates, verify identity, and settle orders via Paystack without creating an account.",
      },
      {
        category: "Operational efficiency",
        status: "Delivered",
        title: "Structured KYC-complete orders",
        detail: "Eliminates repetitive email chasing by delivering dates, quantities, and NIN/RC records in one payload.",
      },
      {
        category: "Revenue opportunities",
        status: "Capability",
        title: "Bulk tier & pre-owned cross-sell",
        detail: "Incentivises 10+ unit institutional bookings while capturing buyers ready to purchase with a 90-day warranty.",
      },
      {
        category: "Organic search visibility",
        status: "Capability",
        title: "7 Nigerian use-case landing pages",
        detail: "Targets high-intent local searches across exams, trainings, conferences, and temporary office setups.",
      },
    ],
    closeLine1: "Building a modern",
    closeLine2: "e-commerce platform",
    closeSub:
      "Replace quote bottlenecks with upfront pricing, embedded verification, and checkout workflows built around how your business actually operates.",
    ctaLabel: "Discuss an e-commerce project",
    exploreLabel: "Explore E-commerce development",
  },

  auxano: {
    practice: "Digital & Technology",
    serviceName: "Enterprise websites",
    serviceSlug: "enterprise-websites",
    clientIndustry: "Integrated ICT, ELV, CCTV & Fire Safety",
    engagementType: "Information Architecture, Interactive Hub & Web UX",
    markets: "Lagos, Abuja & Cairo · Enterprise & Multi-Site",
    heroHeadline:
      "Unifying 32 fragmented technical services into one procurement-ready command platform.",
    desktopImage: "/work/auxano.webp",
    desktopAlt: "Auxano Solutions desktop hero interface positioning integrated IT and security",
    mobileImage: "/work/auxano-mobile.webp",
    mobileAlt: "Auxano Solutions mobile interface",
    metrics: [
      {
        figure: "32",
        label: "Specialised services organised",
        note: "Structured under 6 clear procurement categories replacing flat link dumps.",
        kind: "Delivered",
      },
      {
        figure: "8",
        label: "Interactive ecosystem hotspots",
        note: "Live-view CCTV hub explaining how physical security and IT work together.",
        kind: "Delivered",
      },
      {
        figure: "15+",
        label: "Years of track record framed",
        note: "Founded 2012 · 500+ projects · 200+ clients · 4.5 Google Reviews proof.",
        kind: "Delivered",
      },
      {
        figure: "12",
        label: "Industry vertical pathways",
        note: "Routes facilities and IT leads directly into sector-relevant capabilities.",
        kind: "Capability",
      },
    ],
    overview: {
      summary:
        "Founded in 2012 with presence spanning Lagos, Abuja, and Cairo, Auxano Solutions delivers an exceptionally broad portfolio—500+ projects across 200+ clients covering ICT infrastructure, networking, hardware, software licensing, managed advisory, CCTV, and fire-alarm safety. Its commercial challenge was classic enterprise dilution: when a website lists 32 services flatly, buyers miss cross-system capabilities and split budgets across multiple contractors.",
      mandate:
        "Elevate Auxano’s brand positioning from an equipment vendor to an integrated building-technology partner, translate complex ELV and IT dependencies visually, and introduce self-serve diagnostic capture for early-stage managers.",
      scopeLabel: "Verified footprint",
      scopeValue: "Founded 2012 · Lagos / Abuja / Cairo · 500+ projects · 200+ clients",
    },
    challengesHeading: "Why multi-service IT websites lose multi-system contracts.",
    challenges: [
      {
        num: "01",
        title: "32 technical services diluted inside cluttered navigation",
        body: "Procurement teams hunting for one item—such as CCTV or licensing—rarely realise the same partner can engineer cabling, fire safety, and managed IT.",
      },
      {
        num: "02",
        title: "ELV and infrastructure jargon alienating facility managers",
        body: "Non-technical executives struggle to connect structured cabling, access control, and software licensing into a cohesive operational outcome.",
      },
      {
        num: "03",
        title: "No pathway for cautious, early-stage buyers",
        body: "Visitors who suspect gaps in network security or site compliance bounce when the only conversion action is a formal sales call.",
      },
      {
        num: "04",
        title: "Fragmented regional credibility across key markets",
        body: "Without cohesive proof uniting 15+ years, 500+ deployments, 4.5 Google Reviews, and Lagos/Abuja/Cairo presence, enterprise authority feels understated.",
      },
    ],
    research: {
      heading: "How facilities and IT buyers evaluate an integrated systems partner.",
      insights: [
        {
          title: "Visual ecosystems beat bullet lists",
          body: "Showing physical cameras, servers, access points, and alarms connected inside one screen makes single-vendor accountability immediately obvious.",
        },
        {
          title: "Delivery discipline lowers switching anxiety",
          body: "Explaining how installations are configured, licensed, documented, and supported reassures organisations migrating away from unreliable vendors.",
        },
        {
          title: "Self-assessment captures upstream demand",
          body: "A guided Business Technology Health Check earns trust and surfaces multi-system blind spots before a buyer commits to an RFP.",
        },
      ],
      inflectionQuote:
        "Show the entire connected building in one view—so buyers stop hiring five separate contractors for one workplace.",
      inflectionAttribution: "Information architecture thesis · Auxano Solutions",
    },
    strategyHeading: "Four strategic moves elevating enterprise positioning.",
    strategy: [
      {
        num: "01",
        title: "5-slide command hero",
        body: "Establishes Auxano immediately as one accountable partner across physical security, networking, licensing, fire safety, and managed IT.",
      },
      {
        num: "02",
        title: "6-category, 32-service taxonomy",
        body: "Groups Infrastructure, Networking, Hardware Systems, Software & Licenses, Managed & Advisory, and Fire Alarm & Safety for rapid procurement scanning.",
      },
      {
        num: "03",
        title: "8-hotspot CCTV ecosystem hub",
        body: "Interactive live-view laptop graphic lets managers click through how physical and digital layers integrate without decoding technical manuals.",
      },
      {
        num: "04",
        title: "Health Check & structured intake",
        body: "Pairs 5 delivery-promise tabs (“Installed Right” to “Support That Stays”) with a Health Check self-assessment, 7-field consultation form, and WhatsApp sales.",
      },
    ],
    solutionHeading: "Digital solution and implementation.",
    galleryViews: [
      {
        id: "hero",
        label: "Command Hero",
        src: "/work/auxano-hero.webp",
        alt: "Auxano Solutions hero interface positioning integrated IT and physical security",
        caption:
          "5-slide command opening framing unified ICT, ELV, fire-safety, and managed-support delivery across three regional hubs.",
        businessReason:
          "Anchors enterprise authority in the first viewport with 15+ years, 500+ projects, and multi-discipline positioning.",
      },
      {
        id: "ecosystem",
        label: "8-Hotspot Ecosystem",
        src: "/work/auxano-ecosystem.webp",
        alt: "Auxano Solutions interactive 8-hotspot CCTV and IT ecosystem diagram",
        caption:
          "Interactive CCTV live-view laptop hub linking eight building-security and IT infrastructure layers visually.",
        businessReason:
          "Makes cross-system dependencies intuitive for executives—expanding single-repair enquiries into broader facility scopes.",
      },
      {
        id: "services",
        label: "Service Pillars Carousel",
        src: "/work/auxano-services.webp",
        alt: "Auxano Solutions service pillar cards across Networking, Servers, Software, and IT Management",
        caption:
          "Six procurement-ready categories cleanly deep-linking into all 32 specialised ICT, ELV, and fire-safety services.",
        businessReason:
          "Eliminates menu overwhelm so procurement teams confirm technical capability and shortlist Auxano in seconds.",
      },
    ],
    designSystem: {
      heading: "Corporate dependability paired with interactive command clarity.",
      rationale:
        "Royal cobalt conveys established engineering trust across regional enterprise buyers, obsidian panels frame the interactive CCTV hub with crisp contrast, and signal coral directs attention to actions.",
      swatches: [
        { name: "Royal Cobalt", hex: "#32599A", role: "Enterprise brand trust" },
        { name: "Signal Coral", hex: "#F05A28", role: "Actions & active hotspots" },
        { name: "Obsidian Navy", hex: "#0B1220", role: "Command hub canvas" },
        { name: "Pale Ice", hex: "#F5F8FC", role: "Structured service bands" },
      ],
      typeSpecimen: {
        family: "Clean Enterprise Sans",
        sample: "One building, several critical systems.",
        meta: "Disciplined spacing keeps 32 services, 12 verticals, and 5 delivery tabs effortless to scan.",
      },
      principles: [
        { icon: "layers", text: "One partner across ELV and IT" },
        { icon: "shieldCheck", text: "Configured, licensed and documented" },
        { icon: "compass", text: "Self-assessment before sales call" },
      ],
    },
    journeyHeading: "Guiding facility leaders from single fault to integrated scope.",
    journey: [
      {
        step: "01",
        stage: "Recognise Scope",
        mindset: "Operations manager searches for CCTV, networking, or fire-alarm support.",
        uxDecision: "5-slide hero paired with 6 clean category pillars covering all 32 services.",
        frictionRemoved: "Surfaces adjacent capabilities immediately without burying the buyer in dropdown clutter.",
      },
      {
        step: "02",
        stage: "Explore Connections",
        mindset: "Non-technical buyer wants to understand how systems interact on site.",
        uxDecision: "Interactive 8-hotspot CCTV live-view ecosystem diagram.",
        frictionRemoved: "Replaces dense ELV terminology with an instant visual model of unified accountability.",
      },
      {
        step: "03",
        stage: "Self-Diagnose Gaps",
        mindset: "Manager suspects weak spots but is not ready to request a formal proposal.",
        uxDecision: "Guided Business Technology Health Check plus 5 delivery-promise tabs.",
        frictionRemoved: "Lowers the barrier to engagement and proves Auxano’s disciplined handover standards.",
      },
      {
        step: "04",
        stage: "Initiate Consultation",
        mindset: "Procurement or IT lead is ready to share site scope across Lagos, Abuja, or Cairo.",
        uxDecision: "7-field consultation brief backed by direct WhatsApp sales and 4.5 Google Reviews proof.",
        frictionRemoved: "Matches urgency levels cleanly—structured briefs for RFPs, fast chat for urgent site issues.",
      },
    ],
    technology: {
      heading: "Structured taxonomy and interactive diagnostic UX.",
      summary:
        "Built to balance deep 32-service searchability with tactile interactive modules that educate buyers before sales ever enters the thread.",
      stack: [
        "32-Service Taxonomy",
        "8-Hotspot Interactive Hub",
        "5 Delivery-Promise Tabs",
        "Tech Health Check Tool",
        "12 Industry Pathways",
        "7-Field Scoping Brief",
        "WhatsApp Sales Route",
        "Regional Proof Layer",
      ],
      standards: [
        {
          title: "Procurement-ready taxonomy",
          detail: "Six parent categories separate hardware, software licensing, infrastructure, and fire safety cleanly.",
        },
        {
          title: "Compliance visibility",
          detail: "Elevates fire alarm and safety alongside IT rather than treating regulatory work as an afterthought.",
        },
        {
          title: "Multi-channel conversion",
          detail: "Pairs structured consultation scoping with immediate WhatsApp access for time-sensitive enquiries.",
        },
        {
          title: "Verified reputation framing",
          detail: "Surfaces 2012 founding history, 500+ projects, 200+ clients, and 4.5 Google Reviews consistently.",
        },
      ],
    },
    transformationHeading: "Before and after: strategic positioning.",
    transformation: [
      {
        dimension: "Service clarity",
        before: "32 capabilities competing flatly inside dense vendor lists.",
        after: "6 structured procurement categories guiding visitors cleanly into every specialised service.",
      },
      {
        dimension: "Buyer education",
        before: "Text-heavy technical descriptions expecting buyers to understand ELV integration.",
        after: "Interactive 8-hotspot CCTV ecosystem hub demonstrating connected building systems visually.",
      },
      {
        dimension: "Early-stage lead capture",
        before: "Single contact form serving only buyers already ready to issue an RFP.",
        after: "Business Technology Health Check capturing diagnostic leads upstream before RFP season.",
      },
      {
        dimension: "Delivery confidence",
        before: "Generic claims about quality support without structured lifecycle commitments.",
        after: "5 delivery-promise tabs (“Installed Right” through “Support That Stays”) backed by regional proof.",
      },
    ],
    outcomesHeading: "Measurable deliverables and commercial impact.",
    outcomes: [
      {
        category: "Enterprise positioning",
        status: "Delivered",
        title: "Integrated partner authority",
        detail: "Positions Auxano across ICT, ELV, fire safety, and licensing as one accountable regional contractor.",
      },
      {
        category: "Increased customer engagement",
        status: "Delivered",
        title: "Interactive ecosystem & Health Check",
        detail: "Turns passive scrolling into active exploration and self-diagnosed consultation briefs.",
      },
      {
        category: "Revenue opportunities",
        status: "Capability",
        title: "Cross-system contract expansion",
        detail: "Visual architecture exposes adjacent networking, security, and managed-support scopes naturally.",
      },
      {
        category: "Organic search visibility",
        status: "Capability",
        title: "32-service & 12-industry architecture",
        detail: "Provides dedicated topical depth aligned to sector-specific enterprise buyers in Nigeria and Egypt.",
      },
    ],
    closeLine1: "Unifying a complex",
    closeLine2: "service catalogue",
    closeSub:
      "Turn dozens of disconnected technical offerings into one authoritative digital platform that helps enterprise buyers grasp—and trust—the full picture.",
    ctaLabel: "Discuss an enterprise website",
    exploreLabel: "Explore Enterprise websites",
  },

  ideal: {
    practice: "Digital & Technology",
    serviceName: "Enterprise websites",
    serviceSlug: "enterprise-websites",
    clientIndustry: "Data Centre & Onsite IT Infrastructure",
    engagementType: "Enterprise Positioning, Persona UX & Visual Architecture",
    markets: "Nigeria · International Remote Teams, OEMs & Operators",
    heroHeadline:
      "Making physical data-centre discipline unmistakable before a remote team grants hall access.",
    desktopImage: "/work/ideal.webp",
    desktopAlt: "Ideal Solutions desktop hero featuring uniformed onsite data centre engineers",
    mobileImage: "/work/ideal-mobile.webp",
    mobileAlt: "Ideal Solutions mobile interface",
    metrics: [
      {
        figure: "6",
        label: "Buyer personas addressed",
        note: "Tailored value propositions for Operators, Remote Teams, OEMs, CIOs, Facilities & Procurement.",
        kind: "Delivered",
      },
      {
        figure: "7",
        label: "Core infrastructure pillars",
        note: "Deployment, Smart Hands, Cabling, Server/Storage, Security, Audit & Lifecycle.",
        kind: "Delivered",
      },
      {
        figure: "307",
        label: "Sensors documented (OADC)",
        note: "Wireless sensor deployment across 5 halls plus Paxton Net2 access proof.",
        kind: "Delivered",
      },
      {
        figure: "19",
        label: "Industry verticals mapped",
        note: "Supported by 15+ yrs, 500+ projects, 200+ clients, and 490+ trust callout.",
        kind: "Capability",
      },
    ],
    overview: {
      summary:
        "Ideal Solutions is a specialist onsite execution partner in Ikeja, Lagos supporting live data centres and enterprise IT infrastructure across Nigeria—with 15+ years, 500+ projects, and 200+ clients including OADC, WIOCC Nigeria, South West Bitumen, and Deltatek Offshore. For international IT leaders and OEMs, choosing who gets physical hands inside a production server hall is a high-stakes trust decision.",
      mandate:
        "Build an enterprise-grade digital presence that proves real field discipline visually, speaks precisely to six distinct buyer roles, states honest operational boundaries (non-colocation focus and scoped SLAs), and accelerates qualified infrastructure assessments.",
      scopeLabel: "Verified client boundary",
      scopeValue: "Onsite execution partner · Not a colocation facility · 24/7 SLAs scoped per contract",
    },
    challengesHeading: "Why remote infrastructure buyers hesitate to trust local vendors.",
    challenges: [
      {
        num: "01",
        title: "Stock-photo credibility gap damaging enterprise trust",
        body: "Generic server-room clipart and vague “world-class 24/7” promises fail immediately with international teams inspecting who enters live halls.",
      },
      {
        num: "02",
        title: "Six stakeholders reading for completely different risks",
        body: "A remote network engineer cares about Smart Hands precision, while procurement scrutinises scope boundaries, documentation, and handover accountability.",
      },
      {
        num: "03",
        title: "Mismatched enquiries confusing execution with colocation",
        body: "Without explicit boundaries clarifying that Ideal does not rent racks or operate colocation facilities, sales teams waste time filtering wrong-fit leads.",
      },
      {
        num: "04",
        title: "Invisible field workflow between brief and documented handover",
        body: "Buyers fear sloppy cabling, undocumented rack changes, and zero post-work audit trails when execution standards are merely asserted in text.",
      },
    ],
    research: {
      heading: "What wins trust when the buyer is thousands of kilometres away.",
      insights: [
        {
          title: "Candid scope guardrails signal maturity",
          body: "Explicitly stating what a partner does not do—no rack rental, no colocation, and 24/7 SLAs confirmed per scope—earns immediate respect from enterprise teams.",
        },
        {
          title: "Named institutional deployments outrank adjectives",
          body: "Documenting concrete work such as OADC (307 wireless sensors across 5 halls + Paxton Net2), WIOCC Nigeria, South West Bitumen, and Deltatek Offshore anchors credibility.",
        },
        {
          title: "Spatial diagrams make physical quality legible",
          body: "Mapping a six-step process onto an isometric data-hall schematic communicates operational rigour far faster than paragraphs of policy copy.",
        },
      ],
      inflectionQuote:
        "In mission-critical data centres, honesty about exact scope boundaries builds more enterprise trust than any sweeping guarantee.",
      inflectionAttribution: "Enterprise positioning thesis · Ideal Solutions",
    },
    strategyHeading: "Four design decisions built for high-stakes enterprise buyers.",
    strategy: [
      {
        num: "01",
        title: "Uniformed onsite hero proof",
        body: "Opens on high-contrast dark photography of real uniformed Nigerian engineers paired with verified track-record metrics (15+ yrs, 500+ projects, 200+ clients).",
      },
      {
        num: "02",
        title: "6 buyer-persona switcher",
        body: "Lets Operators, Remote Teams, OEMs & SIs, CIOs & IT, Facilities, and Procurement switch straight into role-specific risk reduction and value.",
      },
      {
        num: "03",
        title: "Isometric data-hall schematic",
        body: "Bespoke spatial diagram anchoring all six stages of The Ideal Standard (01 Assess → 06 Support) to physical zones across the facility.",
      },
      {
        num: "04",
        title: "Guarded, proof-backed conversion",
        body: "Combines 7 core pillars, 19 verticals, named OADC/WIOCC/SWB/Deltatek proof, an 11-item candid FAQ, and direct consultation/WhatsApp dispatch.",
      },
    ],
    solutionHeading: "Digital solution and implementation.",
    galleryViews: [
      {
        id: "hero",
        label: "Onsite Engineer Hero",
        src: "/work/ideal-hero.webp",
        alt: "Ideal Solutions hero featuring onsite data centre engineers and proof bar",
        caption:
          "Dark architectural hero anchored by real uniformed engineering photography and instant track-record authority.",
        businessReason:
          "Differentiates Ideal immediately from stock-photo brokers and builds instant confidence with international decision-makers.",
      },
      {
        id: "standard",
        label: "Isometric Data-Hall Map",
        src: "/work/ideal-standard.webp",
        alt: "Ideal Solutions isometric data hall diagram mapping 01 Assess through 06 Support",
        caption:
          "Custom isometric schematic linking every step of The Ideal Standard (01 Assess → 06 Support) to physical data-hall zones.",
        businessReason:
          "Eliminates ambiguity around rack-and-stack discipline, cabling QA, access control, and documented handover.",
      },
      {
        id: "solutions",
        label: "7-Pillar Service Carousel",
        src: "/work/ideal-solutions.webp",
        alt: "Ideal Solutions 7-pillar data centre and Smart Hands infrastructure service cards",
        caption:
          "Structured showcase covering Deployment, Smart Hands, Network & Cabling, Server/Storage, Security & Access, Audit & Remediation, and Lifecycle.",
        businessReason:
          "Lets OEMs and remote IT leads confirm exact technical scope quickly while clearly reinforcing non-colocation boundaries.",
      },
    ],
    designSystem: {
      heading: "Precision industrial aesthetic mirroring live server-hall standards.",
      rationale:
        "Charcoal and slate navy establish calm mission-critical authority while amber gold highlights critical process checkpoints, persona switches, and direct dispatch actions.",
      swatches: [
        { name: "Hall Charcoal", hex: "#0B0F17", role: "Hero & technical frames" },
        { name: "Amber Gold", hex: "#F2A900", role: "Checkpoints & key CTAs" },
        { name: "Warm Cream", hex: "#FAF6EE", role: "Editorial proof canvas" },
        { name: "Slate Navy", hex: "#1E293B", role: "Blueprint & structural UI" },
      ],
      typeSpecimen: {
        family: "Architectural Grotesk Sans",
        sample: "Inside the data centre, before the first site visit.",
        meta: "Disciplined editorial rhythm tailored for CIOs, systems integrators, and remote operations directors.",
      },
      principles: [
        { icon: "shieldCheck", text: "Honest scope builds enterprise trust" },
        { icon: "server", text: "Real facility context over stock art" },
        { icon: "checkCircle", text: "Documented handover by default" },
      ],
    },
    journeyHeading: "How an international buyer verifies fit before hall access.",
    journey: [
      {
        step: "01",
        stage: "Confirm Real Capability",
        mindset: "Remote lead checks immediately whether Ideal has real uniformed engineers in Nigeria.",
        uxDecision: "Dark hero with authentic onsite engineering photography and verified project counts.",
        frictionRemoved: "Eliminates skepticism associated with anonymous local dispatch brokers.",
      },
      {
        step: "02",
        stage: "Select Buyer Role",
        mindset: "Procurement, OEMs, and CIOs look for entirely different technical assurances.",
        uxDecision: "6-tab persona switcher tailoring execution value to each stakeholder lens.",
        frictionRemoved: "Prevents decision-makers from digging through irrelevant service fluff.",
      },
      {
        step: "03",
        stage: "Audit Field Discipline",
        mindset: "Team needs proof of structured execution, not ad-hoc rack handling.",
        uxDecision: "Isometric data-hall schematic mapping 01 Assess → 06 Support with named OADC/WIOCC records.",
        frictionRemoved: "De-risks handover expectations and documents exact facility competence upfront.",
      },
      {
        step: "04",
        stage: "Verify Scope & Dispatch",
        mindset: "Buyer confirms boundaries (non-colocation, scoped SLAs) before initiating work.",
        uxDecision: "11-item candid FAQ paired with structured requirements form, phone, and WhatsApp access.",
        frictionRemoved: "Filters out colocation rack requests while speeding up legitimate infrastructure briefs.",
      },
    ],
    technology: {
      heading: "Clarity-driven enterprise UX without heavy bloat.",
      summary:
        "Built so high-value B2B buyers experience smooth persona switching, legible isometric schematics, and zero-friction technical validation on desktop or mobile.",
      stack: [
        "6-Persona Switcher",
        "Isometric Hall Schematic",
        "7-Pillar Service System",
        "19 Vertical Pathways",
        "Named Deployment Proof",
        "11-Item Candid FAQ",
        "Scope Guardrails",
        "Direct Dispatch Intake",
      ],
      standards: [
        {
          title: "Explicit scope integrity",
          detail: "Clearly states non-colocation focus and contract-scoped 24/7 SLA availability.",
        },
        {
          title: "Stakeholder-specific UX",
          detail: "Six dedicated persona tabs keep CIOs, OEMs, facilities, and procurement aligned quickly.",
        },
        {
          title: "Auditable reference records",
          detail: "Highlights named deployments across OADC, WIOCC Nigeria, South West Bitumen, and Deltatek Offshore.",
        },
        {
          title: "Dual-speed intake",
          detail: "Structured scoping forms for planned rollouts alongside direct phone/WhatsApp for urgent Smart Hands.",
        },
      ],
    },
    transformationHeading: "Before and after: enterprise positioning.",
    transformation: [
      {
        dimension: "Visual credibility",
        before: "Generic infrastructure websites relying on anonymous stock photography.",
        after: "Real uniformed Nigerian data-centre engineers framed in high-contrast architectural lighting.",
      },
      {
        dimension: "Lead qualification",
        before: "Misaligned enquiries confusing onsite execution with rack rental or colocation.",
        after: "Explicit non-colocation guardrails and scoped-SLA clarity filtering serious briefs early.",
      },
      {
        dimension: "Multi-stakeholder fit",
        before: "One flat service narrative trying to persuade six incompatible buyer roles.",
        after: "Interactive 6-persona switcher addressing Operators, Remote Teams, OEMs, CIOs, Facilities & Procurement.",
      },
      {
        dimension: "Process transparency",
        before: "Execution standards asserted only through text claims.",
        after: "Bespoke isometric data-hall schematic mapping 01 Assess → 06 Support with named OADC proof.",
      },
    ],
    outcomesHeading: "Measurable deliverables and enterprise impact.",
    outcomes: [
      {
        category: "Enterprise market positioning",
        status: "Delivered",
        title: "Mission-critical brand authority",
        detail: "Elevates Ideal alongside global OEM and operator expectations for onsite execution partners.",
      },
      {
        category: "Qualified lead generation",
        status: "Delivered",
        title: "Self-filtering scope guardrails",
        detail: "Candid non-colocation boundaries protect engineering sales teams from wrong-fit rack enquiries.",
      },
      {
        category: "Customer trust",
        status: "Delivered",
        title: "Verifiable proof & field map",
        detail: "Pairs OADC (307 sensors, 5 halls, Paxton Net2), WIOCC, SWB, and Deltatek proof with visual process clarity.",
      },
      {
        category: "Shorter sales cycles",
        status: "Target",
        title: "Pre-validated remote assessments",
        detail: "Persona tabs and 11 candid FAQs are designed to resolve procurement objections before kickoff calls.",
      },
    ],
    closeLine1: "Positioning a technical",
    closeLine2: "infrastructure partner",
    closeSub:
      "Win high-value enterprise contracts by translating real operational discipline, named proof, and honest scope boundaries into unmistakable digital authority.",
    ctaLabel: "Discuss an enterprise website",
    exploreLabel: "Explore Enterprise websites",
  },

  aero: {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Performance Eyewear · Direct-to-Consumer",
    engagementType: "Case Study · Art Direction & Testing System",
    markets: "Paid Social · Reels, Feed & Web Launch",
    heroHeadline:
      "A two-colour creative system engineered to break running-track clichés and lower paid-acquisition waste.",
    desktopImage: "/work/aero-stage.webp",
    desktopAlt: "Aero Eyewear campaign stage showing hero portrait, colour palette, and hook blueprint",
    mobileImage: "/work/aero-mobile.webp",
    mobileAlt: "Aero Eyewear 9:16 vertical mobile paid social ad preview",
    metrics: [
      {
        figure: "1",
        label: "Shoot across 3 aspect ratios",
        note: "Composed safely for 9:16 Reels, 4:5 Meta feeds, and 16:9 web headers.",
        kind: "Capability",
      },
      {
        figure: "2",
        label: "High-tension anchor colours",
        note: "Electric cobalt (#0E4EF5) paired with tangerine orange (#FF6B35) lenses.",
        kind: "Delivered",
      },
      {
        figure: "0–3s",
        label: "Muted thumb-stop blueprint",
        note: "Engineered to earn attention before any headline or voiceover renders.",
        kind: "Delivered",
      },
      {
        figure: "A/B",
        label: "Controlled hook test design",
        note: "Commute portrait vs. macro lens close-up judged on cost per paid order.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "Aero Eyewear is an internal Nobizara case study created to solve a costly paid-social problem: performance eyewear brands routinely spend heavily producing identical running-track footage that weekday commuters scroll past in under half a second. Instead of decorating the ad with more captions, the creative system uses colour tension, angle, and kinetic framing to earn the pause visually.",
      mandate:
        "Deliver a complete, production-ready art direction and experimentation blueprint—covering key frame composition, multi-ratio safe framing, 0–3 second cut logic, and an isolated A/B test plan tied strictly to completed paid orders.",
      scopeLabel: "Project status",
      scopeValue: "Case study · Art direction, multi-crop pack & controlled split test",
    },
    challengesHeading: "Why most performance eyewear ads burn media budget.",
    challenges: [
      {
        num: "01",
        title: "Category blindness from recycled running-track footage",
        body: "When every competitor shows the same sprinter against dusk asphalt, consumers stop registering individual brands before the offer appears.",
      },
      {
        num: "02",
        title: "Silent mobile feeds punishing copy-dependent hooks",
        body: "Ads relying on spoken voiceover or small text overlays lose attention before the product silhouette ever resolves on a commuter’s phone.",
      },
      {
        num: "03",
        title: "Inflated production costs from aspect-ratio reshoots",
        body: "Shooting separate creative setups for vertical Reels, 4:5 feeds, and wide web headers multiplies studio expense and slows testing cadence.",
      },
      {
        num: "04",
        title: "Vanity metrics masking unprofitable hook decisions",
        body: "Optimising for thumb-stop or click curiosity without holding offer and checkout constant fails to reveal which opening drives real paid orders.",
      },
    ],
    research: {
      heading: "Separating visual thumb-stop from profitable acquisition.",
      insights: [
        {
          title: "Complementary colour tension stops peripheral scrolling",
          body: "High-saturation cobalt ripstop outerwear isolates the subject against neutral city backgrounds while tangerine lenses pull focus directly onto the SKU.",
        },
        {
          title: "Implied velocity bridges still and motion formats",
          body: "Low-angle framing with swept braids injects kinetic energy into a single still—creating seamless match-cut anchors for 0–3s video ads.",
        },
        {
          title: "Single-variable testing protects creative budget",
          body: "Comparing lifestyle aspiration against macro lens craftsmanship with identical price, audience, and PDP isolates true commercial performance.",
        },
      ],
      inflectionQuote:
        "If an ad cannot stop the thumb on mute without a single word of copy, no media-buying tweak will rescue the campaign.",
      inflectionAttribution: "Performance creative thesis · Aero Eyewear concept",
    },
    strategyHeading: "Four principles shaping the campaign system.",
    strategy: [
      {
        num: "01",
        title: "Two-colour visual hook",
        body: "Restricts the palette to electric cobalt outerwear and tangerine lenses so the product registers unmistakably at thumbnail size.",
      },
      {
        num: "02",
        title: "Low-angle kinetic composition",
        body: "Elevates an everyday commuter moment into editorial presence using upward perspective and swept braid momentum.",
      },
      {
        num: "03",
        title: "One-shoot multi-crop discipline",
        body: "Protects focal safe zones across 9:16 Reels, 4:5 Meta feed cards, and 16:9 launch banners from a single master setup.",
      },
      {
        num: "04",
        title: "Order-backed split testing",
        body: "Benchmarks the commute-portrait opening directly against a macro product close-up using cost per completed paid order.",
      },
    ],
    solutionHeading: "Creative system and testing architecture.",
    galleryViews: [
      {
        id: "stage",
        label: "Campaign Key Frame",
        src: "/work/aero-stage.webp",
        alt: "Aero Eyewear campaign direction board with palette swatches and 0-3s hook timing",
        caption:
          "Master direction board pairing electric cobalt and tangerine tension with a disciplined 3-second opening arc.",
        businessReason:
          "Establishes instant brand distinction in crowded social feeds without adding clutter or distracting text overlays.",
      },
      {
        id: "breakdown",
        label: "Composition Breakdown",
        src: "/work/aero-breakdown.webp",
        alt: "Aero Eyewear focal zone annotation showing lens contrast, jacket mass, and motion lines",
        caption:
          "Focal study isolating lens contrast, jacket colour mass, and directional motion lines guiding the eye straight to the frame.",
        businessReason:
          "Documents repeatable framing rules so future seasonal SKUs retain the same scroll-stop discipline.",
      },
      {
        id: "cuts",
        label: "Multi-Crop & Split Test",
        src: "/work/aero-cuts.webp",
        alt: "Aero Eyewear 9:16, 4:5, and 16:9 crop guides beside controlled A/B test plan",
        caption:
          "Single-shoot crop matrix across three ratios beside the controlled commute-portrait versus macro close-up test plan.",
        businessReason:
          "Maximises creative yield per shoot while isolating the opening hook variable tied to paid orders.",
      },
    ],
    designSystem: {
      heading: "High-tension palette calibrated for fast mobile feeds.",
      rationale:
        "Electric cobalt claims visual real estate from muted social feeds, while complementary tangerine orange concentrates attention immediately on the eyewear lenses.",
      swatches: [
        { name: "Electric Cobalt", hex: "#0E4EF5", role: "Outerwear scroll-stop mass" },
        { name: "Tangerine Lens", hex: "#FF6B35", role: "Primary SKU focal anchor" },
        { name: "Asphalt Obsidian", hex: "#0B1220", role: "Editorial framing canvas" },
        { name: "Studio White", hex: "#FFFFFF", role: "Clean spec annotations" },
      ],
      typeSpecimen: {
        family: "DM Sans Variable · Editorial",
        sample: "The city seen through orange lenses.",
        meta: "Kept intentionally off the key frame so pure silhouette and lens contrast carry the first three seconds.",
      },
      principles: [
        { icon: "eye", text: "Stop the scroll before copy appears" },
        { icon: "layers", text: "One idea, every aspect ratio" },
        { icon: "target", text: "Test one opening variable at a time" },
      ],
    },
    journeyHeading: "From muted scroll to measurable paid-order learning.",
    journey: [
      {
        step: "01",
        stage: "Earn the Pause (0–1s)",
        mindset: "Commuter scrolls rapidly through muted lifestyle content.",
        uxDecision: "Cobalt jacket field + tangerine lenses hitting immediate complementary contrast.",
        frictionRemoved: "Breaks category fatigue without relying on audio or loud discount banners.",
      },
      {
        step: "02",
        stage: "Deliver Momentum (1–3s)",
        mindset: "Viewer pauses out of curiosity and assesses product relevance.",
        uxDecision: "Low-angle kinetic framing matching into crisp product close-ups.",
        frictionRemoved: "Bridges aspiration and physical frame detail seamlessly before swipe-away.",
      },
      {
        step: "03",
        stage: "Scale Across Ratios",
        mindset: "Brand runs placements across Reels, feeds, and web launch pages simultaneously.",
        uxDecision: "Single master framing protecting safe zones across 9:16, 4:5, and 16:9 crops.",
        frictionRemoved: "Avoids awkward cropped heads or missing lenses and cuts redundant shoot expenses.",
      },
      {
        step: "04",
        stage: "Evaluate on Orders",
        mindset: "Growth lead decides which creative angle earns next month’s media spend.",
        uxDecision: "Controlled A/B split test (commute portrait vs macro close-up) holding offer and PDP constant.",
        frictionRemoved: "Replaces vanity CTR debates with clean cost-per-completed-order evidence.",
      },
    ],
    technology: {
      heading: "Production efficiency built for rapid creative iteration.",
      summary:
        "Combines disciplined AI-assisted photography and art direction with strict measurement hygiene so brands learn faster per naira or dollar spent.",
      stack: [
        "AI Art Direction",
        "0–3s Hook Blueprint",
        "9:16 / 4:5 / 16:9 Safe Pack",
        "Complementary Colour System",
        "Match-Cut Video Framing",
        "Isolated A/B Matrix",
        "UTM Order Attribution",
        "PDP Consistency Check",
      ],
      standards: [
        {
          title: "Zero fabricated results",
          detail: "Explicitly presented as a case study and test framework—no invented ROAS or CPA lifts.",
        },
        {
          title: "Aspect-ratio integrity",
          detail: "Focal zones remain centred and unobstructed across vertical, portrait, and widescreen placements.",
        },
        {
          title: "Isolated test variables",
          detail: "Price, audience, copy, and landing page stay identical so opening visual impact is cleanly measured.",
        },
        {
          title: "Revenue-backed scorecard",
          detail: "Evaluates completed paid orders after cancellations rather than raw impressions.",
        },
      ],
    },
    transformationHeading: "Before and after: creative testing approach.",
    transformation: [
      {
        dimension: "Category differentiation",
        before: "Recycled running-track footage blending invisibly into competitor ads.",
        after: "Two-colour cobalt/tangerine editorial commute concept engineered for muted thumb-stop.",
      },
      {
        dimension: "Production yield",
        before: "Separate shoots and mismatched crops for Reels, feed, and web headers.",
        after: "One master framing system delivering 9:16, 4:5, and 16:9 safely.",
      },
      {
        dimension: "Opening hook clarity",
        before: "Copy-heavy intros failing when viewers scroll with sound off.",
        after: "Pure visual tension and kinetic framing communicating brand and lens in under 3 seconds.",
      },
      {
        dimension: "Commercial measurement",
        before: "Creative winners picked by view counts or subjective team preference.",
        after: "Controlled split test isolating lifestyle vs macro openings on cost per paid order.",
      },
    ],
    outcomesHeading: "Strategic deliverables and target learning.",
    outcomes: [
      {
        category: "Production efficiency",
        status: "Delivered",
        title: "One-shoot multi-ratio blueprint",
        detail: "Eliminates wasted reshoots by safely composing Reels, feed, and banner crops from a single concept.",
      },
      {
        category: "Competitive differentiation",
        status: "Delivered",
        title: "Distinctive two-colour visual system",
        detail: "Replaces generic sports tropes with repeatable cobalt-and-tangerine art direction.",
      },
      {
        category: "Customer acquisition costs",
        status: "Target",
        title: "Controlled CPA hook benchmark",
        detail: "Structured to identify whether commute aspiration or macro lens detail converts cheaper.",
      },
      {
        category: "Scalable testing",
        status: "Capability",
        title: "Repeatable SKU expansion rules",
        detail: "Annotated focal guides allow teams to roll out new colourways quickly without reinventing direction.",
      },
    ],
    closeLine1: "Planning a scroll-stopping",
    closeLine2: "video ad campaign",
    closeSub:
      "Replace generic category footage with sharp art direction, multi-ratio efficiency, and disciplined testing anchored to paid orders.",
    ctaLabel: "Scope an AI video ad test",
    exploreLabel: "Explore AI video advertising",
  },

  sola: {
    practice: "Creative & Production",
    serviceName: "Creative campaigns",
    serviceSlug: "creative-campaigns",
    clientIndustry: "Skincare & SPF · Direct-to-Consumer",
    engagementType: "Case Study · Sensory Direction & PDP Continuity",
    markets: "Paid Social to Mobile Storefront Funnel",
    heroHeadline:
      "Carrying one sunlit feeling seamlessly from social thumb-stop straight into Add to Bag.",
    desktopImage: "/work/sola-stage.webp",
    desktopAlt: "Sola Skin SPF 50 campaign board pairing bottle visual with sunlit colour palette",
    mobileImage: "/work/sola-mobile.webp",
    mobileAlt: "Sola Skin SPF 50 mobile product page continuity frame",
    metrics: [
      {
        figure: "<1s",
        label: "Category recognition goal",
        note: "Palm shadows and sunlit water caustics telegraph SPF instantly on mute.",
        kind: "Target",
      },
      {
        figure: "1",
        label: "Continuous visual thread",
        note: "Matches coral warmth and lighting tone from ad feed directly into the mobile PDP.",
        kind: "Delivered",
      },
      {
        figure: "#1",
        label: "Objection answered visually",
        note: "Fresh splash texture addresses greasy, heavy-sunscreen hesitation before reading copy.",
        kind: "Delivered",
      },
      {
        figure: "A/B",
        label: "Funnel continuity test plan",
        note: "Benchmarks matched sensory coral PDP vs neutral white catalogue control.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "Sola Skin is an internal Nobizara case study tackling the hidden conversion leak inside D2C beauty launches. Emerging skincare brands lose shoppers twice: first when unfamiliar bottles vanish inside crowded social feeds, and again when a rich editorial ad click lands on a sterile white catalogue product page that breaks emotional momentum.",
      mandate:
        "Build a repeatable, single-bottle sensory campaign language grounded in afternoon light, water texture, and unmistakable thumbnail legibility—extending that exact visual promise seamlessly into the mobile storefront Add to Bag experience.",
      scopeLabel: "Project status",
      scopeValue: "Case study · Key visual direction, lighting study & ad-to-PDP test plan",
    },
    challengesHeading: "Why emerging skincare brands lose momentum after the click.",
    challenges: [
      {
        num: "01",
        title: "Unfamiliar packaging vanishing in fast social feeds",
        body: "New SPF bottles lack household recognition, leaving less than a second to signal category, quality, and mood visually.",
      },
      {
        num: "02",
        title: "Buyer hesitation around heavy, greasy SPF texture",
        body: "Shoppers hesitate to try unfamiliar sunscreen unless lightweight, hydrating finish is communicated intuitively before reading ingredient claims.",
      },
      {
        num: "03",
        title: "Visual whiplash between editorial ads and sterile PDPs",
        body: "Clicking a warm sunlit campaign ad only to land on a stark white packshot resets emotional conviction and drives avoidable bounce.",
      },
      {
        num: "04",
        title: "Unverified beauty art direction ignoring return rates",
        body: "Over-stylised visuals that misrepresent bottle tone or feel may earn initial clicks while silently inflating post-delivery returns.",
      },
    ],
    research: {
      heading: "Visual cues that convert hesitant first-time skincare buyers.",
      insights: [
        {
          title: "Environment conveys formula faster than adjectives",
          body: "Hard palm shadows, sunlit water caustics, and suspended droplets promise lightweight hydration instantaneously without a sentence of copy.",
        },
        {
          title: "Label legibility must survive thumbnail compression",
          body: "High-contrast cream typography set across matte coral packaging stays readable even inside small mobile story and retargeting frames.",
        },
        {
          title: "Ad-to-storefront continuity lowers post-click friction",
          body: "Preserving identical palette temperature and mood across the mobile landing screen reinforces trust right when buyers decide to Add to Bag.",
        },
      ],
      inflectionQuote:
        "The sale does not break because the bottle is unknown—it breaks when the product page forgets the feeling the ad promised.",
      inflectionAttribution: "Conversion continuity thesis · Sola Skin concept",
    },
    strategyHeading: "Four creative rules uniting brand desire and checkout clarity.",
    strategy: [
      {
        num: "01",
        title: "Afternoon sunlight signature",
        body: "Anchors the visual world in warm palm shadows and refracted water caustics for sub-second SPF category recognition.",
      },
      {
        num: "02",
        title: "Objection-solving water texture",
        body: "Uses crisp splash arcs and droplets to answer greasy-sunscreen hesitation visually before a visitor reads a word.",
      },
      {
        num: "03",
        title: "Thumbnail-grade bottle contrast",
        body: "Frames a matte coral bottle (#E9532B) with a crisp angled cream wordmark legible across every small mobile placement.",
      },
      {
        num: "04",
        title: "Matched ad-to-PDP continuity",
        body: "Extends exact lighting warmth into the mobile Add to Bag view—designed to split-test against a neutral white control.",
      },
    ],
    solutionHeading: "Visual system and funnel continuity.",
    galleryViews: [
      {
        id: "stage",
        label: "Hero Key Visual",
        src: "/work/sola-stage.webp",
        alt: "Sola Skin SPF 50 campaign board with coral, caustic, and shadow colour swatches",
        caption:
          "Tactile afternoon visual system pairing matte coral packaging with warm caustic light and shadow discipline.",
        businessReason:
          "Establishes immediate SPF recognition and emotional warmth in under one second on competitive social feeds.",
      },
      {
        id: "breakdown",
        label: "Light & Label Study",
        src: "/work/sola-breakdown.webp",
        alt: "Sola Skin composition annotation detailing palm shadows, wordmark contrast, and caustics",
        caption:
          "Composition annotation documenting palm shadow leading lines, crisp angled wordmark contrast, and suspended droplets.",
        businessReason:
          "Provides repeatable art-direction guardrails that scale effortlessly as new skincare SKUs join the line.",
      },
      {
        id: "pdp",
        label: "Ad-to-PDP Continuity",
        src: "/work/sola-pdp.webp",
        alt: "Sola Skin funnel comparison matching sensory coral ad to coral product page versus white control",
        caption:
          "Side-by-side funnel test comparing a colour-matched sensory coral product page against a sterile white packshot baseline.",
        businessReason:
          "Eliminates post-click visual disconnect and isolates measurable impact on completed purchases and return rates.",
      },
    ],
    designSystem: {
      heading: "A sensory palette engineered to travel cleanly into checkout.",
      rationale:
        "Matte coral anchors packaging recall, sunlit peach and caustic tones establish hydration warmth, and crisp cream typography maintains unmistakable legibility across mobile story scales.",
      swatches: [
        { name: "Matte Coral", hex: "#E9532B", role: "Bottle & brand anchor" },
        { name: "Sunlit Caustic", hex: "#F3A26C", role: "Refracted warmth & PDP wash" },
        { name: "Palm Shadow", hex: "#2A1F1D", role: "Depth & contrast lines" },
        { name: "Warm Cream", hex: "#FFF9F2", role: "Label & editorial legibility" },
      ],
      typeSpecimen: {
        family: "DM Sans Variable · Refined Display",
        sample: "A whole afternoon in one frame.",
        meta: "Balanced between editorial restraint and crisp mobile thumbnail readability.",
      },
      principles: [
        { icon: "sun", text: "Show the feeling, not just the bottle" },
        { icon: "layers", text: "Match ad promise to landing page" },
        { icon: "target", text: "Measure completed orders and returns" },
      ],
    },
    journeyHeading: "Preserving sensory conviction from social impression to order.",
    journey: [
      {
        step: "01",
        stage: "Instant Recognition",
        mindset: "Shopper flicks past dozens of beauty ads looking for something fresh and credible.",
        uxDecision: "Palm shadows, sunlit caustics, and crisp matte coral silhouette.",
        frictionRemoved: "Communicates SPF category and mood immediately without relying on loud copy.",
      },
      {
        step: "02",
        stage: "Resolve Texture Doubt",
        mindset: "Buyer wonders if the sunscreen feels heavy, chalky, or greasy.",
        uxDecision: "Fresh suspended water droplets and splash arc surrounding the bottle.",
        frictionRemoved: "Addresses the #1 purchase objection intuitively before scrolling down to claims.",
      },
      {
        step: "03",
        stage: "Seamless PDP Landing",
        mindset: "Clicked ad sets a warm emotional expectation that the store must honour.",
        uxDecision: "Mobile product page carrying identical sunlit coral colour temperature into Add to Bag.",
        frictionRemoved: "Stops post-click bounce caused by sterile white catalogue whiplash.",
      },
      {
        step: "04",
        stage: "Validate Commercial Lift",
        mindset: "Brand team measures whether sensory alignment increases real profitable orders.",
        uxDecision: "Benchmark comparison against neutral white packshot control tracking purchases and returns.",
        frictionRemoved: "Prevents pretty creative from masking higher return rates or weak checkout conversion.",
      },
    ],
    technology: {
      heading: "Single-bottle discipline scalable across entire SKU lines.",
      summary:
        "Documented as a modular lighting, angle, and landing-continuity kit so growing D2C brands can expand ranges without losing visual coherence.",
      stack: [
        "Lighting Direction Kit",
        "AI Photography Direction",
        "Caustic Texture System",
        "Thumbnail Contrast Audit",
        "Matched Mobile PDP UI",
        "SKU Expansion Rules",
        "Continuity Split Test",
        "Returns Tracking Plan",
      ],
      standards: [
        {
          title: "Zero fabricated lifts",
          detail: "Presented honestly as a case study and experiment design with no invented sales metrics.",
        },
        {
          title: "Thumbnail-grade legibility",
          detail: "Wordmark contrast verified at small mobile story and retargeting card sizes.",
        },
        {
          title: "End-to-end funnel harmony",
          detail: "Ad creative and mobile Add to Bag viewport share one deliberate colour temperature.",
        },
        {
          title: "Return-aware evaluation",
          detail: "Tracks net completed orders alongside product returns to protect margin.",
        },
      ],
    },
    transformationHeading: "Before and after: ad-to-checkout continuity.",
    transformation: [
      {
        dimension: "Category recognition",
        before: "Generic bottle cut-outs blending into crowded skincare feeds.",
        after: "Distinctive palm shadows, sunlit water caustics, and matte coral contrast.",
      },
      {
        dimension: "Texture objection",
        before: "Relying purely on text bullets (“non-greasy”, “lightweight”) to reassure buyers.",
        after: "Suspended water droplets and splash texture communicating lightweight hydration immediately.",
      },
      {
        dimension: "Post-click transition",
        before: "Rich editorial ad dumping buyers onto a sterile white catalogue page.",
        after: "Colour-matched sunlit coral mobile PDP preserving conviction through Add to Bag.",
      },
      {
        dimension: "Performance validation",
        before: "Judging beauty creative strictly on clicks or engagement likes.",
        after: "Continuity split test measuring net completed purchases and return rates against control.",
      },
    ],
    outcomesHeading: "Strategic deliverables and test targets.",
    outcomes: [
      {
        category: "Brand credibility",
        status: "Delivered",
        title: "Cohesive sensory launch world",
        detail: "Elevates an unfamiliar single SKU into a recognisable, afternoon-lit brand system.",
      },
      {
        category: "Higher conversion readiness",
        status: "Target",
        title: "Reduced post-click bounce",
        detail: "Matched coral PDP continuity is designed to preserve emotional momentum straight into checkout.",
      },
      {
        category: "Long-term scalability",
        status: "Capability",
        title: "Modular SKU visual grammar",
        detail: "Shadow angle, droplet physics, and wordmark rules replicate cleanly across future releases.",
      },
      {
        category: "Commercial accountability",
        status: "Delivered",
        title: "Revenue & returns test design",
        detail: "Pairs creative direction with a disciplined baseline comparison protecting net margin.",
      },
    ],
    closeLine1: "Launching a cohesive",
    closeLine2: "product campaign",
    closeSub:
      "Connect thumb-stopping creative direction directly to the mobile landing experience so paid clicks actually turn into confident orders.",
    ctaLabel: "Develop a campaign concept",
    exploreLabel: "Explore Creative campaigns",
  },

  velta: {
    practice: "Digital & Technology",
    serviceName: "Mobile applications",
    serviceSlug: "mobile-applications",
    clientIndustry: "Personal Finance & Cross-Border Remittances",
    engagementType: "Mobile App Design & Product Architecture",
    markets: "Lagos & Diaspora · NGN, GBP & USD",
    heroHeadline:
      "One calm multi-currency wallet turning fragmented remittances and shared household bills into transparent flows.",
    desktopImage: "/work/velta-stage.webp",
    desktopAlt: "Velta multi-currency mobile banking app showing FX quote, home pots, and bill split receipt",
    mobileImage: "/work/velta-mobile.webp",
    mobileAlt: "Velta mobile home screen with combined NGN, GBP, and USD balances",
    metrics: [
      {
        figure: "3",
        label: "Currencies in one view",
        note: "NGN, GBP, and USD combined cleanly with live FX conversion rules.",
        kind: "Delivered",
      },
      {
        figure: "14:22",
        label: "FX rate-lock timer UX",
        note: "Transparent countdown protects senders before debiting any card.",
        kind: "Capability",
      },
      {
        figure: "0",
        label: "Hidden fee surprises",
        note: "Network fee and exact family payout sit right above Confirm Transfer.",
        kind: "Delivered",
      },
      {
        figure: "3-tap",
        label: "Shared bill settlement",
        note: "Split rent, power, and family care pots with live Paid/Pending states.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "Velta addresses how modern mobile finance serves households split between Nigeria and the diaspora. Managing naira bills, GBP/USD savings, and recurring family support across disconnected apps creates unnecessary FX anxiety, awkward WhatsApp receipt chasing, and avoidable late-night transfer errors.",
      mandate:
        "Design an uncluttered iOS and Android experience uniting multi-currency balances, locked FX quote protection, shared household pots, and clear split-bill settlement — backed by offline-safe queueing and high-trust biometric guardrails.",
      scopeLabel: "Project scope",
      scopeValue: "iOS & Android · Multi-currency wallet, FX lock & shared pots",
    },
    challengesHeading: "Where everyday cross-border money apps break trust.",
    challenges: [
      {
        num: "01",
        title: "Fragmented apps separating savings, bills, and FX",
        body: "Users bounce between remittance providers, naira banks, and spreadsheets simply to know what is reserved for rent versus family support.",
      },
      {
        num: "02",
        title: "Opaque exchange rates shifting during checkout",
        body: "When the final naira payout differs from the quote screen, senders lose confidence and abandon transfers right before payment.",
      },
      {
        num: "03",
        title: "Messy group bill tracking inside chat threads",
        body: "Shared flat expenses like diesel, inverter maintenance, or fibre rely on screenshots that bury who paid and who still owes.",
      },
      {
        num: "04",
        title: "Fragile mobile UX under fluctuating networks",
        body: "Double-debit anxiety spikes when a transfer spinner freezes without clear queued, pending, or rate-expired recovery guidance.",
      },
    ],
    research: {
      heading: "What makes households trust a mobile wallet immediately.",
      insights: [
        {
          title: "Clarity on arrival beats flashy charts",
          body: "Senders care first about exact family receipt amount, locked countdown window, and network fee — not decorative portfolio curves.",
        },
        {
          title: "Tabular numerals prevent scanning errors",
          body: "Aligning NGN, GBP, and USD digits vertically eliminates misread zeros when comparing rent pots and quick transfers on the move.",
        },
        {
          title: "Safe recovery states earn repeat use",
          body: "Clear banners explaining rate expiry, offline queueing, and biometric checks above ₦100,000 reassure cautious users.",
        },
      ],
      inflectionQuote:
        "Never ask someone to press Confirm on a cross-border transfer until the exact rate, fee, and arrival window sit side by side.",
      inflectionAttribution: "Product trust principle · Velta",
    },
    strategyHeading: "Four product decisions anchoring the mobile flow.",
    strategy: [
      {
        num: "01",
        title: "Combined multi-currency home",
        body: "Presents NGN, GBP, and USD totals inside one restrained hero card alongside direct Send, Convert, and Add Pot actions.",
      },
      {
        num: "02",
        title: "Locked FX quote protection",
        body: "Displays a live countdown timer, transparent zero-fee line, and exact recipient amount before any debit occurs.",
      },
      {
        num: "03",
        title: "Shared household pots",
        body: "Turns recurring Lagos rent reserves, mum’s care pots, and PHCN/fibre splits into structured progress cards with shareable links.",
      },
      {
        num: "04",
        title: "Recoverable edge-case UX",
        body: "Builds explicit rate-expiry refresh, offline queued transfers, and FaceID verification prompts directly into the component kit.",
      },
    ],
    solutionHeading: "Digital solution and mobile flows.",
    galleryViews: [
      {
        id: "stage",
        label: "Hero Product Stage",
        src: "/work/velta-stage.webp",
        alt: "Velta multi-currency mobile app showing home wallet, locked FX transfer, and bill split screens",
        caption:
          "Three-screen showcase connecting the multi-currency home wallet, locked FX transfer screen, and shared bill receipt.",
        businessReason:
          "Establishes instant product clarity across remittance, household saving, and bill splitting in a single executive view.",
      },
      {
        id: "flow",
        label: "3-Step Transfer Flow",
        src: "/work/velta-flow.webp",
        alt: "Velta 3-step sequence from multi-currency home to FX lock quote and bill split receipt",
        caption:
          "End-to-end journey mapping home balance triage, locked GBP-to-NGN quote review, and multi-participant split confirmation.",
        businessReason:
          "Reduces transfer hesitation by keeping rate lock, fee lines, and participant status visible at every step.",
      },
      {
        id: "system",
        label: "Tokens & Edge States",
        src: "/work/velta-system.webp",
        alt: "Velta design system tokens showing colour palette, offline states, and accessibility standards",
        caption:
          "Production token kit documenting Deep Pine contrast, rate-expired recovery, offline queues, and 48px thumb-ready tap targets.",
        businessReason:
          "Shortens engineering handoff by solving real mobile failure modes before sprint one begins.",
      },
    ],
    designSystem: {
      heading: "Restrained banking contrast paired with unmistakable mint cues.",
      rationale:
        "Deep pine establishes institutional stability while mint signal highlights confirmed rates, active progress, and primary actions across bright daylight screens.",
      swatches: [
        { name: "Deep Pine", hex: "#0A2622", role: "Primary balance & authority" },
        { name: "Mint Signal", hex: "#2EE6A8", role: "Actions & locked rate cues" },
        { name: "Calm Mist", hex: "#F6F9F8", role: "Readable daylight canvas" },
        { name: "Obsidian Ink", hex: "#0B1220", role: "Tabular numeric hierarchy" },
      ],
      typeSpecimen: {
        family: "System Geometric Sans · Tabular Numerals",
        sample: "₦4,820,450 · £1,140 · $890",
        meta: "Strict tabular numeric alignment prevents decimal shifting during live FX edits.",
      },
      principles: [
        { icon: "lock", text: "Rate locked before confirmation" },
        { icon: "shieldCheck", text: "Biometric gate above ₦100,000" },
        { icon: "zap", text: "Zero double-debit offline queues" },
      ],
    },
    journeyHeading: "From checking balance to settling a family transfer safely.",
    journey: [
      {
        step: "01",
        stage: "View Unified Total",
        mindset: "User opens the app wanting an instant snapshot across naira and diaspora savings.",
        uxDecision: "Combined balance card showing NGN, GBP, and USD pills above shared household pots.",
        frictionRemoved: "Eliminates switching between three apps just to reconcile monthly commitments.",
      },
      {
        step: "02",
        stage: "Lock FX Quote",
        mindset: "Sender worries the exchange rate will shift mid-transfer.",
        uxDecision: "Live countdown timer paired with explicit zero-fee breakdown and arrival estimate.",
        frictionRemoved: "Replaces hidden spread surprises with guaranteed pre-confirmation numbers.",
      },
      {
        step: "03",
        stage: "Verify & Send",
        mindset: "User wants speed without compromising security on higher-value transfers.",
        uxDecision: "Biometric FaceID step above ₦100,000 plus offline-safe request queuing.",
        frictionRemoved: "Protects high-value transfers while eliminating panic during signal drops.",
      },
      {
        step: "04",
        stage: "Share Split Receipt",
        mindset: "Group expenses stall when proof stays buried inside private screenshots.",
        uxDecision: "Shareable receipt card listing Paid and Pending statuses clearly with text labels.",
        frictionRemoved: "Ends repetitive follow-up chats across flatmates and family contributors.",
      },
    ],
    technology: {
      heading: "Mobile engineering blueprint for low-latency finance.",
      summary:
        "Specified as a resilient React Native or native iOS/Android architecture built around idempotent transfers, secure local caching, and accessible tap targets.",
      stack: [
        "iOS & Android Native UX",
        "Tabular FX Formatting",
        "Idempotent Transfer Keys",
        "Encrypted Local Queue",
        "Biometric Step-Up Auth",
        "Push Receipt Links",
        "48px Touch Ergonomics",
        "Accessible Status Labels",
      ],
      standards: [
        {
          title: "Zero colour-only status",
          detail: "Paid, Pending, and Reminded split states pair colour with explicit text labels.",
        },
        {
          title: "Rate-expiry safety",
          detail: "Expired FX quotes block debit until the user explicitly refreshes and approves.",
        },
        {
          title: "Step-up security",
          detail: "Transactions above ₦100,000 enforce biometric re-verification automatically.",
        },
        {
          title: "Transparent validation scope",
          detail: "Deliverables distinguish completed product architecture from target live benchmarks — zero fabricated transaction volumes.",
        },
      ],
    },
    transformationHeading: "Before and after: personal finance UX.",
    transformation: [
      {
        dimension: "Currency visibility",
        before: "Separate banking and remittance apps hiding combined household liquidity.",
        after: "Unified NGN, GBP, and USD hero summary linking directly into shared pots.",
      },
      {
        dimension: "FX transparency",
        before: "Spread adjustments surfacing silently only after entering card details.",
        after: "Locked countdown quote showing exact recipient payout and network fee upfront.",
      },
      {
        dimension: "Group bill tracking",
        before: "Manual bank-transfer screenshots lost inside noisy chat groups.",
        after: "Structured split receipts with live Paid/Pending tracking and shareable links.",
      },
      {
        dimension: "Network resilience",
        before: "Ambiguous loading spinners encouraging accidental duplicate transfers.",
        after: "Explicit offline-queued banners paired with idempotent retry protection.",
      },
    ],
    outcomesHeading: "Product deliverables and validation targets.",
    outcomes: [
      {
        category: "Product architecture",
        status: "Delivered",
        title: "End-to-end 3-currency flow",
        detail: "Covers home wallet, FX quote lock, household pots, and split settlement in one cohesive kit.",
      },
      {
        category: "Trust & conversion",
        status: "Target",
        title: "Transfer completion lift",
        detail: "Structured to benchmark locked-quote completion against standard variable-rate flows.",
      },
      {
        category: "Risk reduction",
        status: "Delivered",
        title: "Explicit failure-state design",
        detail: "Rate expiry, offline queuing, and FaceID thresholds defined cleanly before build.",
      },
      {
        category: "Engagement",
        status: "Capability",
        title: "Repeat household pot funding",
        detail: "Shared rent and care pots encourage recurring monthly deposits over one-off transfers.",
      },
    ],
    closeLine1: "Designing a trusted",
    closeLine2: "fintech mobile app",
    closeSub:
      "Turn complex FX rules, multi-currency balances, and security checks into a calm mobile experience customers use with confidence.",
    ctaLabel: "Scope a mobile app project",
    exploreLabel: "Explore Mobile applications",
  },

  claracare: {
    practice: "Digital & Technology",
    serviceName: "Mobile applications",
    serviceSlug: "mobile-applications",
    clientIndustry: "Telehealth, Diagnostics & Pharmacy Access",
    engagementType: "Mobile App Design & Service Architecture",
    markets: "Lagos & Abuja · HMO & Private Patients",
    heroHeadline:
      "Safety-first symptom triage, doorstep lab pickups, and verified refills inside one calm mobile journey.",
    desktopImage: "/work/claracare-stage.webp",
    desktopAlt: "ClaraCare telehealth mobile app showing care hub, symptom triage, and lab tracker",
    mobileImage: "/work/claracare-mobile.webp",
    mobileAlt: "ClaraCare mobile home screen with HMO badge and symptom check CTA",
    metrics: [
      {
        figure: "3-step",
        label: "Guided symptom triage",
        note: "Routes urgent red-flag cases to emergency guidance before any queue.",
        kind: "Delivered",
      },
      {
        figure: "2-way",
        label: "Video → audio fallback",
        note: "Drops smoothly to voice when mobile cellular bandwidth fluctuates.",
        kind: "Capability",
      },
      {
        figure: "4",
        label: "Lab pickup milestones",
        note: "Tracks phlebotomist assignment through doctor-reviewed PDF results.",
        kind: "Delivered",
      },
      {
        figure: "<3 min",
        label: "Target doctor match window",
        note: "Benchmark designed to test triage-to-consult speed on mobile networks.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "ClaraCare tackles everyday healthcare friction across Nigerian cities. Patients dealing with fever, routine panels, or recurring prescriptions often bounce between crowded clinics, confusing HMO portals, and unverified pharmacies — wasting hours before seeing a qualified clinician.",
      mandate:
        "Design a trustworthy mobile care experience combining HMO visibility, safety-first symptom triage with explicit red-flag escalation, doorstep lab sample pickups, and verified pharmacy refills without panic-inducing medical clutter.",
      scopeLabel: "Project scope",
      scopeValue: "Symptom triage, doorstep lab tracking & verified refills",
    },
    challengesHeading: "Why patients abandon digital health apps mid-journey.",
    challenges: [
      {
        num: "01",
        title: "Long intake forms delaying care when people feel unwell",
        body: "Forcing tired patients through dozens of tiny inputs creates drop-off before a doctor ever sees their symptoms.",
      },
      {
        num: "02",
        title: "Dangerous ambiguity around urgent warning symptoms",
        body: "Generic chat queues must never trap someone experiencing chest pain or breathlessness behind routine waiting screens.",
      },
      {
        num: "03",
        title: "Fragmented lab results and opaque sample tracking",
        body: "After booking a home test, patients repeatedly call support simply to confirm when the phlebotomist arrives or when PDFs are ready.",
      },
      {
        num: "04",
        title: "Low confidence in prescription authenticity and HMO cover",
        body: "Unclear batch provenance and hidden HMO eligibility drive anxious users back to unverified walk-in counters.",
      },
    ],
    research: {
      heading: "Designing clinical clarity that reduces anxiety on mobile.",
      insights: [
        {
          title: "Escalation boundaries build trust fast",
          body: "Placing an unmistakable red-flag notice inside triage signals clinical responsibility instead of hiding behind marketing slogans.",
        },
        {
          title: "Voice fallback saves consultations on real networks",
          body: "Automatically stepping down from video to crisp audio preserves clinician continuity when LTE drops mid-appointment.",
        },
        {
          title: "Plain-language lab context beats raw numbers",
          body: "Attaching concise summary notes beside the downloadable PDF lets patients understand urgency while retaining full medical records.",
        },
      ],
      inflectionQuote:
        "A good health app does not try to handle every case inside chat — it recognises when to speed you to a doctor and when to escalate immediately.",
      inflectionAttribution: "Clinical UX principle · ClaraCare",
    },
    strategyHeading: "Four service-design decisions for dependable care.",
    strategy: [
      {
        num: "01",
        title: "HMO-linked care hub",
        body: "Surfaces active HMO status, quick symptom check, doorstep labs, and refill delivery inside one calm home layout.",
      },
      {
        num: "02",
        title: "Red-flag triage gating",
        body: "Large single-select symptom duration buttons paired with a clear emergency notice bypassing routine queues when needed.",
      },
      {
        num: "03",
        title: "Milestone lab tracker",
        body: "Maps request confirmation, phlebotomist dispatch, ISO lab transit, and doctor-reviewed results transparently.",
      },
      {
        num: "04",
        title: "Verified refill provenance",
        body: "Displays NAFDAC batch verification cues at handover alongside expiring consent-gated PDF record links.",
      },
    ],
    solutionHeading: "Digital solution and patient flows.",
    galleryViews: [
      {
        id: "stage",
        label: "Care Hub & Triage Stage",
        src: "/work/claracare-stage.webp",
        alt: "ClaraCare mobile screens showcasing care hub, symptom triage, and lab pickup tracking",
        caption:
          "Unified care hub linking HMO status, quick symptom triage, doorstep lab diagnostics, and pharmacy refills.",
        businessReason:
          "Replaces fragmented WhatsApp bookings with one repeatable, high-trust clinical journey.",
      },
      {
        id: "flow",
        label: "3-Step Patient Flow",
        src: "/work/claracare-flow.webp",
        alt: "ClaraCare 3-step patient sequence from HMO hub to symptom triage and lab tracking",
        caption:
          "Step-by-step progression from symptom check through red-flag safety gating to scheduled doorstep pickup.",
        businessReason:
          "Cuts intake hesitation while ensuring urgent warning signs trigger immediate escalation.",
      },
      {
        id: "system",
        label: "Clinical Tokens & Safety",
        src: "/work/claracare-system.webp",
        alt: "ClaraCare design tokens displaying clinical palette, red-flag escalation, and audio fallback",
        caption:
          "Clinical blue palette, emergency redirect patterns, expiring PDF consent links, and automatic audio fallback specs.",
        businessReason:
          "Provides clear governance boundaries essential for HMO, clinic, and pharmacy onboarding.",
      },
    ],
    designSystem: {
      heading: "Calm clinical hierarchy separating routine care from urgent alerts.",
      rationale:
        "Deep clinical blue anchors medical credibility, sky pulse directs primary actions, ice canvas preserves airy readability, and reserved crimson appears exclusively on red-flag warnings.",
      swatches: [
        { name: "Clinical Blue", hex: "#143B7B", role: "Medical authority & nav" },
        { name: "Sky Pulse", hex: "#38BDF8", role: "Primary care actions" },
        { name: "Ice Canvas", hex: "#F4F8FC", role: "Calm reading surface" },
        { name: "Red-Flag Alert", hex: "#DC2626", role: "Emergency warnings only" },
      ],
      typeSpecimen: {
        family: "System Geometric Sans · Readable Clinical Scale",
        sample: "Not feeling right today?",
        meta: "Generous line spacing keeps symptom options legible during stress or fatigue.",
      },
      principles: [
        { icon: "shieldCheck", text: "Emergency escalation before chat" },
        { icon: "lock", text: "Consent-gated expiring lab links" },
        { icon: "checkCircle", text: "NAFDAC batch verification cues" },
      ],
    },
    journeyHeading: "From uneasy symptoms to doctor-reviewed clarity.",
    journey: [
      {
        step: "01",
        stage: "Confirm Coverage",
        mindset: "Patient wants fast care without guessing out-of-pocket costs.",
        uxDecision: "Prominent HMO Linked pill and plain service tiles for labs and refills.",
        frictionRemoved: "Eliminates surprise eligibility rejections after booking an appointment.",
      },
      {
        step: "02",
        stage: "Triage Safely",
        mindset: "User wants to describe duration quickly without reading dense medical forms.",
        uxDecision: "Single-tap duration cards paired with explicit red-flag warning banner.",
        frictionRemoved: "Protects patient safety while trimming intake friction to seconds.",
      },
      {
        step: "03",
        stage: "Consult Anywhere",
        mindset: "Patient fears dropped video calls wasting consultation minutes.",
        uxDecision: "Automatic Video → Audio fallback preserving the active doctor session.",
        frictionRemoved: "Keeps appointments reliable across uneven mobile cellular coverage.",
      },
      {
        step: "04",
        stage: "Track Lab & Refill",
        mindset: "Follow-through stalls when sample pickups or PDF results feel invisible.",
        uxDecision: "4-stage pickup tracker with calendar export and verified Rx batch handover.",
        frictionRemoved: "Cuts inbound support calls chasing lab timelines or authentic stock.",
      },
    ],
    technology: {
      heading: "Resilient, privacy-aware healthcare app architecture.",
      summary:
        "Architected around encrypted patient documents, low-bandwidth media fallbacks, and clean separation between routine bookings and emergency redirects.",
      stack: [
        "iOS & Android Care App",
        "Video → Audio Fallback",
        "Encrypted Lab PDFs",
        "Expiring Share Links",
        "HMO Eligibility Hook",
        "Batch QR Verification",
        "Opt-In Refill Alerts",
        "4-Stage Order Tracking",
      ],
      standards: [
        {
          title: "Explicit clinical boundaries",
          detail: "Red-flag notices appear inside triage rather than buried in terms and conditions.",
        },
        {
          title: "Privacy-first sharing",
          detail: "Lab result links expire automatically so sensitive records do not linger online.",
        },
        {
          title: "Quiet reminder cadence",
          detail: "Medication and refill alerts remain strictly opt-in during daytime hours.",
        },
        {
          title: "Transparent validation scope",
          detail: "Deliverables distinguish completed product architecture from target live benchmarks — zero fabricated patient metrics.",
        },
      ],
    },
    transformationHeading: "Before and after: patient care UX.",
    transformation: [
      {
        dimension: "Symptom intake",
        before: "Long free-text forms delaying access to a clinician.",
        after: "Guided 3-step tap triage pairing duration cards with red-flag safety gating.",
      },
      {
        dimension: "Call reliability",
        before: "Dropped video appointments whenever mobile data fluctuates.",
        after: "Automatic step-down to audio preserving consultation continuity.",
      },
      {
        dimension: "Diagnostic visibility",
        before: "Manual phone calls checking lab pickup timing and PDF readiness.",
        after: "4-milestone live tracker delivering doctor-reviewed results straight to Records.",
      },
      {
        dimension: "Pharmacy confidence",
        before: "Zero sourcing transparency during routine prescription deliveries.",
        after: "Batch-referenced verification markers displayed cleanly at handover.",
      },
    ],
    outcomesHeading: "Product deliverables and validation targets.",
    outcomes: [
      {
        category: "Patient safety",
        status: "Delivered",
        title: "Red-flag triage architecture",
        detail: "Prevents routine chat queues from delaying urgent emergency escalation.",
      },
      {
        category: "Conversion speed",
        status: "Target",
        title: "Faster triage-to-consult flow",
        detail: "Structured to test booking completion under three minutes on mobile networks.",
      },
      {
        category: "Trust & retention",
        status: "Delivered",
        title: "Verified refill & lab tracking",
        detail: "Connects HMO eligibility, pickup status, and batch cues into one calm hub.",
      },
      {
        category: "Accessibility",
        status: "Capability",
        title: "Low-bandwidth consult resilience",
        detail: "Voice fallback keeps care usable beyond perfect Wi-Fi environments.",
      },
    ],
    closeLine1: "Building a digital",
    closeLine2: "health product",
    closeSub:
      "Design patient journeys that earn clinical trust, handle low bandwidth gracefully, and remove anxiety from every diagnostic step.",
    ctaLabel: "Scope a healthcare app",
    exploreLabel: "Explore Mobile applications",
  },

  zurimove: {
    practice: "Digital & Technology",
    serviceName: "Mobile applications",
    serviceSlug: "mobile-applications",
    clientIndustry: "Urban Mobility & Electric Vehicle Fleets",
    engagementType: "Mobile App Design & Live Telemetry",
    markets: "Lagos Urban Corridors · Commuters & Fleet Ops",
    heroHeadline:
      "Glare-tested EV range telemetry, live battery swap queues, and offline-ready QR unlocks for city commuters.",
    desktopImage: "/work/zurimove-stage.webp",
    desktopAlt: "ZuriMove EV fleet companion app showing map telemetry, swap queue, and VAT trip receipt",
    mobileImage: "/work/zurimove-mobile.webp",
    mobileAlt: "ZuriMove mobile map screen with nearby battery swap hubs and range readout",
    metrics: [
      {
        figure: "2 min",
        label: "Swap hub ETA framing",
        note: "Displays live charged pack counts before riders detour across traffic.",
        kind: "Capability",
      },
      {
        figure: "86%",
        label: "Glare-tested SoC legibility",
        note: "High-contrast volt-lime typography built for sunlit handlebar mounts.",
        kind: "Delivered",
      },
      {
        figure: "Offline",
        label: "Cached QR unlock tokens",
        note: "Signed tokens keep basement and parking-garage rides unblocked.",
        kind: "Capability",
      },
      {
        figure: "1-tap",
        label: "Corporate VAT receipts",
        note: "Downloads clean itemised trip breakdowns ready for expense claims.",
        kind: "Delivered",
      },
    ],
    overview: {
      summary:
        "ZuriMove tackles the biggest adoption barrier for electric urban mobility: range anxiety and unreliable infrastructure visibility. Riders switch back to combustion transport the moment battery percentages look stale, swap hubs sit empty, or basement garages kill the unlock button.",
      mandate:
        "Design a rugged, daylight-readable companion app uniting real-time vehicle state-of-charge, live swap-station queues, upfront fare caps, offline-capable QR unlocks, and instant VAT trip receipts.",
      scopeLabel: "Project scope",
      scopeValue: "Fleet telemetry, swap routing & corporate receipts",
    },
    challengesHeading: "Why commuters abandon EV and fleet companion apps.",
    challenges: [
      {
        num: "01",
        title: "Unreliable range estimates triggering detour panic",
        body: "When battery displays omit GPS staleness or real city range, riders lose trust midway across long corridors.",
      },
      {
        num: "02",
        title: "Blind trips to empty battery swap stations",
        body: "Arriving at a hub only to find zero charged packs wastes commuter time and kills repeat pass renewals.",
      },
      {
        num: "03",
        title: "Failed QR unlocks inside weak-signal garages",
        body: "Cloud-only authentication traps riders standing beside charged vehicles inside basement car parks.",
      },
      {
        num: "04",
        title: "Messy fare totals missing corporate expense detail",
        body: "Commuters reimbursing daily rides need clear base unlock, distance lines, and downloadable VAT receipts.",
      },
    ],
    research: {
      heading: "Separating actionable telemetry from dashboard clutter.",
      insights: [
        {
          title: "Stale pings must be surfaced honestly",
          body: "Showing a crisp “12s ago” GPS indicator lets riders judge signal freshness rather than trusting frozen dots blindly.",
        },
        {
          title: "Swap queues belong on the primary map",
          body: "Exposing charged pack counts (e.g., 11 vs 2 packs) and reserve windows prevents wasted queues at peak hours.",
        },
        {
          title: "High-contrast dark mode shines outdoors",
          body: "Volt-lime metrics over deep night slate maintain sharp separation on bright sunlit screens during quick stops.",
        },
      ],
      inflectionQuote:
        "Range confidence is a UX problem before it is a battery problem — tell riders where the next charged pack is waiting.",
      inflectionAttribution: "Mobility UX principle · ZuriMove",
    },
    strategyHeading: "Four design priorities built for city transit speed.",
    strategy: [
      {
        num: "01",
        title: "Live corridor telemetry map",
        body: "Surfaces nearby swap hubs, route path, vehicle SoC, estimated city range, and today’s fare total without clutter.",
      },
      {
        num: "02",
        title: "Reservable swap-hub queues",
        body: "Lists real charged counts, expected swap duration, and 10-minute pack reservations across major city depots.",
      },
      {
        num: "03",
        title: "Cached offline QR unlocks",
        body: "Pre-signs short-lived unlock tokens locally so weak basement reception never stalls a morning departure.",
      },
      {
        num: "04",
        title: "Itemised commute receipts",
        body: "Breaks down base unlock, distance fee, estimated CO₂ avoided, and one-tap VAT receipt download.",
      },
    ],
    solutionHeading: "Digital solution and telemetry flows.",
    galleryViews: [
      {
        id: "stage",
        label: "Telemetry Hero Stage",
        src: "/work/zurimove-stage.webp",
        alt: "ZuriMove EV companion app featuring swap queue, live fleet map, and trip receipt",
        caption:
          "Three-screen showcase uniting live corridor mapping, battery swap queue visibility, and clean VAT receipts.",
        businessReason:
          "Replaces anxiety with predictable trip planning — the core driver behind repeat commuter pass adoption.",
      },
      {
        id: "flow",
        label: "Ride & Swap Flow",
        src: "/work/zurimove-flow.webp",
        alt: "ZuriMove 3-step sequence from live map to swap station queue and cashless receipt",
        caption:
          "End-to-end rider sequence moving smoothly from vehicle discovery to hub reservation and expense-ready settlement.",
        businessReason:
          "Eliminates wasted hub detours while capturing corporate commute budgets through transparent billing.",
      },
      {
        id: "system",
        label: "Contrast & Edge States",
        src: "/work/zurimove-system.webp",
        alt: "ZuriMove dark design tokens documenting stale GPS alerts, low pack routing, and cached QR",
        caption:
          "Daylight-tested volt-lime token kit defining stale GPS badges, low-battery buffers, and offline QR unlock recovery.",
        businessReason:
          "Addresses harsh real-world riding conditions so hardware and software teams share one operational standard.",
      },
    ],
    designSystem: {
      heading: "Glare-tested dark contrast engineered for outdoor glanceability.",
      rationale:
        "Night slate eliminates harsh glare reflection, volt lime anchors live energy and primary unlock actions, and cool receipt mist keeps post-trip accounting crisp and printable.",
      swatches: [
        { name: "Night Slate", hex: "#0C111B", role: "Primary outdoor canvas" },
        { name: "Volt Lime", hex: "#B6F336", role: "SoC, CTAs & live packs" },
        { name: "Surface Navy", hex: "#1E293B", role: "Telemetry & queue cards" },
        { name: "Receipt Mist", hex: "#E8EEF5", role: "Post-trip billing view" },
      ],
      typeSpecimen: {
        family: "System Geometric Sans · High-Legibility Numeric",
        sample: "86% SoC · 64 km city range",
        meta: "Oversized readout rhythm readable in under one second between traffic stops.",
      },
      principles: [
        { icon: "zap", text: "Live pack counts before detour" },
        { icon: "activity", text: "Surface GPS ping age honestly" },
        { icon: "lock", text: "Cached QR works underground" },
      ],
    },
    journeyHeading: "From checking nearby range to downloading a trip receipt.",
    journey: [
      {
        step: "01",
        stage: "Spot Charged Vehicle",
        mindset: "Rider wants the closest charged unit with zero surprise detours.",
        uxDecision: "Corridor map showing nearby hubs alongside explicit SoC and city range.",
        frictionRemoved: "Replaces vague dots with actionable range and fare visibility.",
      },
      {
        step: "02",
        stage: "Check & Reserve Swap",
        mindset: "Commuter needs assurance a charged pack awaits on longer routes.",
        uxDecision: "Hub queue cards colour-coded by charged pack levels with 10-min reserve button.",
        frictionRemoved: "Eliminates arriving at depleted depots during rush hour.",
      },
      {
        step: "03",
        stage: "Unlock Anywhere",
        mindset: "Basement signal loss must not delay departure.",
        uxDecision: "Single Tap QR to Ride flow backed by signed offline unlock cache.",
        frictionRemoved: "Prevents frustrating unlock failures inside underground parking garages.",
      },
      {
        step: "04",
        stage: "Settle & Expense",
        mindset: "Corporate riders need clean records for monthly reimbursement.",
        uxDecision: "High-contrast light receipt card detailing base unlock, distance, CO₂, and VAT download.",
        frictionRemoved: "Turns casual trips into friction-free corporate commuter usage.",
      },
    ],
    technology: {
      heading: "Telemetry-driven mobility UX built for patchy signal.",
      summary:
        "Designed to run gracefully across live MQTT vehicle streams, local QR token caching, and clear degraded-network banners.",
      stack: [
        "iOS & Android Fleet App",
        "Cached QR Token Auth",
        "Live Swap Queue Stream",
        "Stale-Ping Detection",
        "Low-Buffer Hub Routing",
        "Upfront Fare Cap Logic",
        "PDF VAT Receipt Export",
        "Daylight Contrast Tokens",
      ],
      standards: [
        {
          title: "Explicit freshness indicators",
          detail: "Telemetry badges always report when vehicle data lags beyond live thresholds.",
        },
        {
          title: "Proactive swap nudges",
          detail: "Packs dropping near 15% automatically highlight the nearest charged depot.",
        },
        {
          title: "Clean billing separation",
          detail: "Promotional passes never obscure upfront unlock or distance pricing.",
        },
        {
          title: "Transparent validation scope",
          detail: "Deliverables distinguish completed product architecture from target live benchmarks — zero fabricated fleet counts.",
        },
      ],
    },
    transformationHeading: "Before and after: EV mobility UX.",
    transformation: [
      {
        dimension: "Range confidence",
        before: "Opaque percentages hiding GPS delay and swap-hub availability.",
        after: "Live SoC paired with real city range, ping age, and nearby charged pack counts.",
      },
      {
        dimension: "Station detours",
        before: "Riders guessing which depot still holds charged batteries.",
        after: "Queue bars and 10-minute pack reservations surfaced directly from the map.",
      },
      {
        dimension: "Garage unlock reliability",
        before: "Unlock buttons failing silently whenever cellular drops underground.",
        after: "Signed cached QR tokens enabling smooth offline ride initiation.",
      },
      {
        dimension: "Expense readiness",
        before: "Bare debit SMS alerts lacking distance, tax, or corporate details.",
        after: "Itemised post-trip cards with one-tap downloadable VAT receipts.",
      },
    ],
    outcomesHeading: "Product deliverables and validation targets.",
    outcomes: [
      {
        category: "Operational UX",
        status: "Delivered",
        title: "Full map-to-receipt telemetry kit",
        detail: "Unifies corridor map, swap queues, offline unlock rules, and billing views.",
      },
      {
        category: "Reliability",
        status: "Target",
        title: "Higher underground unlock success",
        detail: "Cached QR architecture structured to test unlock reliability in weak-signal zones.",
      },
      {
        category: "Commuter retention",
        status: "Capability",
        title: "Corporate pass readiness",
        detail: "Itemised VAT receipts support recurring employer-reimbursed commute plans.",
      },
      {
        category: "Safety & clarity",
        status: "Delivered",
        title: "Daylight-legible status hierarchy",
        detail: "Glare-tested dark canvas ensures critical SoC readouts remain effortless outdoors.",
      },
    ],
    closeLine1: "Launching a connected",
    closeLine2: "mobility platform",
    closeSub:
      "Turn real-time vehicle telemetry, battery swaps, and trip settlement into an interface commuters rely on every morning.",
    ctaLabel: "Scope a mobility app",
    exploreLabel: "Explore Mobile applications",
  },

  sabicalm: {
    practice: "Digital & Technology",
    serviceName: "Mobile applications",
    serviceSlug: "mobile-applications",
    clientIndustry: "Audio Wellness & Mindful Productivity",
    engagementType: "Mobile App Design & Audio Experience",
    markets: "Urban Professionals · Offline-First Mobile",
    heroHeadline:
      "Quiet, streak-free audio decompression engineered for noisy commutes and data-conscious phones.",
    desktopImage: "/work/sabicalm-stage.webp",
    desktopAlt: "SabiCalm audio wellness app showing offline packs, commute player, and gentle reflection",
    mobileImage: "/work/sabicalm-mobile.webp",
    mobileAlt: "SabiCalm mobile player screen with warm terracotta waveform and offline badge",
    metrics: [
      {
        figure: "<5 MB",
        label: "Audio footprint per session",
        note: "Speech-tuned Opus compression keeps offline packs lean on older phones.",
        kind: "Capability",
      },
      {
        figure: "0",
        label: "Guilt streaks or red badges",
        note: "Missed days never reset progress or trigger nagging push alerts.",
        kind: "Delivered",
      },
      {
        figure: "1-hand",
        label: "Commute player ergonomics",
        note: "Play, pause, and check-in controls sit cleanly within thumb reach.",
        kind: "Delivered",
      },
      {
        figure: "30-day",
        label: "Voluntary return benchmark",
        note: "Designed to compare calm opt-in retention against streak-driven apps.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "SabiCalm reimagines audio wellness for people living inside loud, high-pressure cities. Most mindfulness apps borrow aggressive gaming mechanics — red broken-streak alerts, noisy badges, and heavy streaming files — creating the exact digital anxiety users downloaded the app to escape.",
      mandate:
        "Craft an editorial, warm-toned UX system anchored by Wi-Fi-cached audio packs under 5 MB per session, quiet-by-default notification controls, instant office transcripts, and gentle weekly reflections free from guilt loops.",
      scopeLabel: "Project scope",
      scopeValue: "Offline audio packs, gentle check-ins & quiet retention",
    },
    challengesHeading: "Why noisy wellness apps burn out the people they aim to help.",
    challenges: [
      {
        num: "01",
        title: "Gamified streak penalties turning rest into another chore",
        body: "Punishing a single skipped evening with a reset counter drives anxious users to mute and uninstall permanently.",
      },
      {
        num: "02",
        title: "Heavy streaming audio draining mobile data mid-commute",
        body: "Buffering sessions over unstable cellular corridors breaks calm immediately right when listeners need quiet most.",
      },
      {
        num: "03",
        title: "Visual clutter echoing social feeds instead of quiet space",
        body: "Neon gradients, crowded libraries, and pop-up upsells raise cognitive noise the moment the app opens.",
      },
      {
        num: "04",
        title: "Audio-only formats excluding silent office breaks",
        body: "Professionals without earbuds cannot engage with short resets when transcripts are unavailable.",
      },
    ],
    research: {
      heading: "Designing retention rooted in respect rather than nagging.",
      insights: [
        {
          title: "Showing up matters more than consecutive counters",
          body: "Framing a week as “four different days” celebrates real consistency while accepting that rest belongs in any rhythm.",
        },
        {
          title: "Storage transparency earns trust on everyday phones",
          body: "Listing exact megabytes (e.g., 41 MB used across 3 packs) lets data-conscious users cache offline confidently.",
        },
        {
          title: "Warm editorial tones calm visual tension",
          body: "Pairing terracotta, warm linen, and muted sage softens glare compared to glossy hyper-saturated wellness templates.",
        },
      ],
      inflectionQuote:
        "A wellness product that scolds you for missing a day has already forgotten what it was built to protect.",
      inflectionAttribution: "Retention ethics principle · SabiCalm",
    },
    strategyHeading: "Four product rules shaping a calmer interface.",
    strategy: [
      {
        num: "01",
        title: "Single-hand commute player",
        body: "Pairs a crisp terracotta waveform with oversized pause controls and one-tap Heavy/Steady/Light mood check-ins.",
      },
      {
        num: "02",
        title: "Lean Wi-Fi offline packs",
        body: "Downloads compact Opus sessions under 5 MB each with explicit storage management and zero mid-commute buffering.",
      },
      {
        num: "03",
        title: "Streak-free weekly reflection",
        body: "Replaces harsh counters with gentle dot rhythm cards acknowledging every day a listener returned.",
      },
      {
        num: "04",
        title: "Quiet-by-default alerts",
        body: "Keeps push reminders strictly opt-in alongside instant transcript mode for earbud-free office pauses.",
      },
    ],
    solutionHeading: "Digital solution and experience craft.",
    galleryViews: [
      {
        id: "stage",
        label: "Editorial Hero Stage",
        src: "/work/sabicalm-stage.webp",
        alt: "SabiCalm audio wellness app showing offline packs, commute player, and soft reflection",
        caption:
          "Warm linen and terracotta interface uniting the commute audio player, Wi-Fi packs, and streak-free reflections.",
        businessReason:
          "Differentiates immediately in a crowded category dominated by loud neon productivity clones.",
      },
      {
        id: "flow",
        label: "Calm 3-Step Flow",
        src: "/work/sabicalm-flow.webp",
        alt: "SabiCalm 3-step sequence from player to offline pack storage and weekly reflection",
        caption:
          "Cohesive listener journey moving from five-minute traffic decompression to offline management and quiet closure.",
        businessReason:
          "Makes daily use effortless on patchy data connections and lower-storage handsets.",
      },
      {
        id: "system",
        label: "Tokens & Ethics Kit",
        src: "/work/sabicalm-system.webp",
        alt: "SabiCalm warm editorial palette, retention ethics cards, and data sensitivity standards",
        caption:
          "Restrained palette tokens, quiet-by-default notification rules, and speech-tuned Opus compression standards.",
        businessReason:
          "Documents clear anti-dark-pattern guidelines aligning product teams around healthy long-term retention.",
      },
    ],
    designSystem: {
      heading: "Tactile earth tones lowering visual noise at first glance.",
      rationale:
        "Warm linen replaces harsh sterile white, espresso ink delivers soft editorial contrast, terracotta marks active audio playback, and muted sage signals calm completion.",
      swatches: [
        { name: "Terracotta", hex: "#C85A32", role: "Active waveform & focus" },
        { name: "Warm Linen", hex: "#F7F1E8", role: "Restful primary canvas" },
        { name: "Espresso Ink", hex: "#231A17", role: "Editorial text & reflection" },
        { name: "Muted Sage", hex: "#8EA89A", role: "Offline & steady states" },
      ],
      typeSpecimen: {
        family: "System Editorial Sans · Unhurried Rhythm",
        sample: "No streaks today. Just five quiet minutes.",
        meta: "Conversational pacing lowers reading effort compared to clipped command UI copy.",
      },
      principles: [
        { icon: "sun", text: "No guilt badges or broken streaks" },
        { icon: "database", text: "Under 5 MB per cached session" },
        { icon: "eye", text: "Transcript mode for quiet spaces" },
      ],
    },
    journeyHeading: "From stressful commute to quiet, guilt-free closure.",
    journey: [
      {
        step: "01",
        stage: "Open Without Noise",
        mindset: "Listener wants a brief pause without wading through menus or upsells.",
        uxDecision: "One featured 6-minute commute reset with clear MB size and Offline Ready pill.",
        frictionRemoved: "Eliminates decision paralysis and mobile-data hesitation immediately.",
      },
      {
        step: "02",
        stage: "Press Play One-Handed",
        mindset: "User sits in moving traffic or crowded transit juggling bags.",
        uxDecision: "Large terracotta playback control paired with lock-screen pause/skip hooks.",
        frictionRemoved: "Supports eyes-free listening without delicate precision taps.",
      },
      {
        step: "03",
        stage: "Log How It Feels",
        mindset: "Listener wants a quick check-in without typing journal paragraphs.",
        uxDecision: "Three restrained state tiles (Heavy, Steady, Light) directly beneath the player.",
        frictionRemoved: "Keeps emotional tracking gentle, private, and under two seconds.",
      },
      {
        step: "04",
        stage: "Close With Grace",
        mindset: "User wraps up a session wanting affirmation, not pressure for tomorrow.",
        uxDecision: "Streak-free 7-day rhythm card celebrating days visited without resetting misses.",
        frictionRemoved: "Prevents reminder fatigue and builds voluntary long-term return habits.",
      },
    ],
    technology: {
      heading: "Offline-first media delivery engineered for everyday devices.",
      summary:
        "Specified around compact audio codecs, clean local storage caps, and accessible text fallbacks that run smoothly without constant connectivity.",
      stack: [
        "Opus Speech Audio",
        "Wi-Fi Pack Pre-Cache",
        "Storage Cap Controls",
        "Lock-Screen Media API",
        "Transcript Sync View",
        "Opt-In Quiet Alerts",
        "Local Reflection Store",
        "Zero-Tracker Privacy",
      ],
      standards: [
        {
          title: "Compact session footprint",
          detail: "Targets under 5 MB per guided session to respect capped mobile data plans.",
        },
        {
          title: "Anti-guilt notification rule",
          detail: "Zero red badge counters or streak-break warnings enabled anywhere in the UX.",
        },
        {
          title: "Earbud-free parity",
          detail: "Every guided audio reset includes clean readable transcripts for quiet offices.",
        },
        {
          title: "Transparent validation scope",
          detail: "Deliverables distinguish completed product architecture from target live benchmarks — zero fabricated retention lifts.",
        },
      ],
    },
    transformationHeading: "Before and after: wellness UX ethics.",
    transformation: [
      {
        dimension: "Retention mechanic",
        before: "Broken-streak alerts shaming users for missing a single busy evening.",
        after: "Streak-free weekly reflection highlighting days visited with rest welcomed.",
      },
      {
        dimension: "Connectivity & data",
        before: "Heavy streaming audio stuttering over fluctuating urban mobile networks.",
        after: "Compact Wi-Fi-cached Opus packs under 5 MB with transparent storage limits.",
      },
      {
        dimension: "Visual tone",
        before: "Glossy neon templates competing aggressively for attention.",
        after: "Warm terracotta, linen, and sage editorial calm lowering visual tension.",
      },
      {
        dimension: "Workplace usability",
        before: "Audio-only resets unusable when listeners lack earbuds.",
        after: "Instant readable transcript mode mirroring every guided track.",
      },
    ],
    outcomesHeading: "Product deliverables and validation targets.",
    outcomes: [
      {
        category: "UX craft",
        status: "Delivered",
        title: "Cohesive editorial design system",
        detail: "Complete palette, player, offline storage, and ethical notification specification.",
      },
      {
        category: "Retention quality",
        status: "Target",
        title: "Voluntary 30-day return test",
        detail: "Structured to benchmark gentle opt-in habits against streak-driven push cohorts.",
      },
      {
        category: "Accessibility",
        status: "Capability",
        title: "Zero-data & transcript parity",
        detail: "Usable across older phones, patchy corridors, and quiet offices equally.",
      },
      {
        category: "Brand differentiation",
        status: "Delivered",
        title: "Distinct anti-anxiety positioning",
        detail: "Stands apart cleanly from gamified habit trackers crowded with upsells.",
      },
    ],
    closeLine1: "Building a calmer",
    closeLine2: "mobile wellness app",
    closeSub:
      "Replace noisy templates and dark patterns with thoughtful, human-centred interfaces people genuinely enjoy returning to.",
    ctaLabel: "Scope a mobile app project",
    exploreLabel: "Explore Mobile applications",
  },

  tovamart: {
    practice: "Digital & Technology",
    serviceName: "Mobile applications",
    serviceSlug: "mobile-applications",
    clientIndustry: "Omnichannel Retail, Grocery & Loyalty",
    engagementType: "Mobile App Design & Retail Checkout",
    markets: "Urban Supermarkets · In-Store & Online Sync",
    heroHeadline:
      "Scan-in-aisle checkout, instant exit QR passes, and transparent naira-back loyalty that skips till queues.",
    desktopImage: "/work/tovamart-stage.webp",
    desktopAlt: "TovaMart scan-and-go retail app showing barcode scan, live basket, and exit pass QR",
    mobileImage: "/work/tovamart-mobile.webp",
    mobileAlt: "TovaMart mobile basket screen with live running total and naira-back reward",
    metrics: [
      {
        figure: "₦-back",
        label: "Transparent loyalty currency",
        note: "Replaces confusing points math with exact naira savings deducted live.",
        kind: "Delivered",
      },
      {
        figure: "1-tap",
        label: "Manual barcode fallback",
        note: "Recovers smoothly whenever torn or creased shelf labels refuse to scan.",
        kind: "Delivered",
      },
      {
        figure: "QR",
        label: "Express exit pass verification",
        note: "Caches paid order passes locally even when mall Wi-Fi fluctuates.",
        kind: "Capability",
      },
      {
        figure: "0 till",
        label: "Target checkout wait reduction",
        note: "Structured to benchmark express lane time against conventional queues.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "TovaMart tackles peak-hour checkout frustration in modern urban retail. Shoppers abandon planned baskets when tills back up, loyalty programs hide value behind confusing points multipliers, and paper receipts fade long before anyone needs a warranty or return.",
      mandate:
        "Design a fast, transparent scan-and-go retail companion pairing live basket pricing, instant naira-back reward deductions, torn-barcode fallback flows, permanent VAT digital receipts, and express exit QR verification.",
      scopeLabel: "Project scope",
      scopeValue: "In-store scanning, naira-back rewards & digital receipts",
    },
    challengesHeading: "Where urban retail checkout loses loyal baskets.",
    challenges: [
      {
        num: "01",
        title: "Peak-hour queues triggering impulse basket abandonment",
        body: "Busy evening shoppers put down fresh items when moving three essentials through a single till takes twenty minutes.",
      },
      {
        num: "02",
        title: "Confusing loyalty points masking actual monetary value",
        body: "Saying “450 points earned” tells shoppers nothing useful compared to showing exact naira saved off the current basket.",
      },
      {
        num: "03",
        title: "Fragile barcode scanning stalling in real supermarket aisles",
        body: "Crinkled wrappers, dim shelves, and scratched labels break scan-and-go trust unless manual SKU lookup sits one tap away.",
      },
      {
        num: "04",
        title: "Lost paper receipts complicating returns and warranties",
        body: "Without synced digital records tied to each order, resolving exchanges or faulty goods frustrates both staff and buyers.",
      },
    ],
    research: {
      heading: "Making speed and loss-prevention work comfortably together.",
      insights: [
        {
          title: "Running totals reduce register shock",
          body: "Showing exact cumulative cost inclusive of VAT and reward savings while walking the aisles helps families budget confidently.",
        },
        {
          title: "Simple cash-back drives stronger repeat habits",
          body: "Instant naira-back labels directly under scanned items communicate value faster than end-of-month voucher emails.",
        },
        {
          title: "Guided spot-checks keep express lanes honest",
          body: "Friendly attendant prompts for weight checks avoid accusatory gate delays while protecting store shrinkage.",
        },
      ],
      inflectionQuote:
        "Show shoppers the real naira they are saving while the item is still in their hand — not on a mystery voucher six weeks later.",
      inflectionAttribution: "Retail UX principle · TovaMart",
    },
    strategyHeading: "Four commerce moves powering queue-free retail.",
    strategy: [
      {
        num: "01",
        title: "Live in-aisle scanning basket",
        body: "Combines crisp quantity steppers, VAT-inclusive totals, and instant naira-back deduction before pressing Pay.",
      },
      {
        num: "02",
        title: "Torn-barcode recovery UX",
        body: "Places manual barcode entry directly below the viewfinder so damaged labels never freeze the shopping trip.",
      },
      {
        num: "03",
        title: "Offline-resilient exit QR",
        body: "Generates a high-contrast express gate pass paired with permanent email and in-app VAT receipts.",
      },
      {
        num: "04",
        title: "Omnichannel basket sync",
        body: "Carries out-of-stock or skipped items straight into home delivery without forcing shoppers to rebuild lists.",
      },
    ],
    solutionHeading: "Digital solution and retail flows.",
    galleryViews: [
      {
        id: "stage",
        label: "Scan-and-Go Hero Stage",
        src: "/work/tovamart-stage.webp",
        alt: "TovaMart mobile app showing barcode scanner, live basket, and exit pass QR",
        caption:
          "Three-screen retail experience bridging in-aisle barcode scanning, live naira-back totals, and express gate exit.",
        businessReason:
          "Turns peak-hour congestion into an effortless express lane while capturing structured loyalty data.",
      },
      {
        id: "flow",
        label: "3-Step Store Flow",
        src: "/work/tovamart-flow.webp",
        alt: "TovaMart 3-step checkout flow from basket overview to scanner fallback and exit QR",
        caption:
          "Focused journey from live item review through barcode scanning with instant manual fallback to paid exit QR pass.",
        businessReason:
          "Eliminates till wait anxiety and handles real aisle edge cases without halting conversion.",
      },
      {
        id: "system",
        label: "Retail Tokens & Edge States",
        src: "/work/tovamart-system.webp",
        alt: "TovaMart tokens displaying midnight navy palette, torn barcode fallback, and online sync",
        caption:
          "Design tokens pairing pricing clarity with torn-label recovery, attendant weight checks, and delivery basket sync.",
        businessReason:
          "Equips store operations and engineering teams with practical shrinkage and UX guardrails upfront.",
      },
    ],
    designSystem: {
      heading: "Sharp retail pricing hierarchy built for fast aisle decisions.",
      rationale:
        "Midnight navy establishes crisp structure, signal orange drives scanning and reward cues, warm paper surface keeps receipts inviting, and ink black ensures naira figures pop instantly.",
      swatches: [
        { name: "Midnight Navy", hex: "#161B33", role: "Store header & QR frame" },
        { name: "Signal Orange", hex: "#FF6B35", role: "Scan CTA & naira-back" },
        { name: "Paper Warmth", hex: "#FAF9F7", role: "Basket & receipt canvas" },
        { name: "Ink Black", hex: "#111827", role: "Pricing & barcode contrast" },
      ],
      typeSpecimen: {
        family: "System Geometric Sans · Crisp Receipt Hierarchy",
        sample: "₦22,120 · incl. ₦680 reward",
        meta: "Live breakdown keeps shoppers certain of every deduction before exit verification.",
      },
      principles: [
        { icon: "creditCard", text: "Show real naira-back, not points" },
        { icon: "zap", text: "Manual lookup for torn labels" },
        { icon: "checkCircle", text: "Permanent digital VAT receipts" },
      ],
    },
    journeyHeading: "From picking up groceries to walking straight past the till.",
    journey: [
      {
        step: "01",
        stage: "Enter Active Store",
        mindset: "Shopper opens the app walking in expecting instant local stock prices.",
        uxDecision: "Store-aware header (Ikeja Mall · Active) alongside live naira-back club pill.",
        frictionRemoved: "Confirms shelf prices match app totals before scanning begins.",
      },
      {
        step: "02",
        stage: "Scan With Fallback",
        mindset: "Shopper scans fast but hits occasional creased or unreadable wrappers.",
        uxDecision: "Dedicated viewfinder paired with 1-tap Enter Barcode Manually fallback.",
        frictionRemoved: "Keeps aisle scanning moving instead of forcing shoppers back to the till.",
      },
      {
        step: "03",
        stage: "Review Live Total",
        mindset: "Buyer checks remaining budget and reward savings before checkout.",
        uxDecision: "Inline quantity steppers and transparent total inclusive of naira-back discount.",
        frictionRemoved: "Removes surprise tax or coupon math at payment time.",
      },
      {
        step: "04",
        stage: "Exit With QR Pass",
        mindset: "Shopper wants rapid gate verification and a lasting receipt.",
        uxDecision: "High-contrast cached exit QR plus email/in-app VAT archive.",
        frictionRemoved: "Bypasses till lines reliably even when store Wi-Fi fluctuates.",
      },
    ],
    technology: {
      heading: "Omnichannel retail architecture connecting aisles and delivery.",
      summary:
        "Specified to pair rapid camera scanning with cached exit passes, guided weight-check prompts, and shared online/in-store basket sync.",
      stack: [
        "Camera Barcode Engine",
        "Manual SKU Fallback",
        "Live Tax & Reward Math",
        "Cached Exit QR Pass",
        "Attendant Check Prompt",
        "Online Basket Sync",
        "Email VAT Receipts",
        "Store Geofence Switch",
      ],
      standards: [
        {
          title: "No surprise checkout fees",
          detail: "VAT and loyalty deductions update immediately on the basket summary before payment.",
        },
        {
          title: "Graceful barcode recovery",
          detail: "Manual entry keeps baskets moving when physical labels are damaged or wet.",
        },
        {
          title: "Loss-prevention balance",
          detail: "Randomised weight-check prompts stay respectful and fast at express gates.",
        },
        {
          title: "Transparent validation scope",
          detail: "Deliverables distinguish completed product architecture from target live benchmarks — zero fabricated store sales claims.",
        },
      ],
    },
    transformationHeading: "Before and after: supermarket checkout UX.",
    transformation: [
      {
        dimension: "Checkout speed",
        before: "Single-lane peak-hour queues forcing rushed shoppers to abandon baskets.",
        after: "Self-serve aisle scanning concluding in an express cached QR exit pass.",
      },
      {
        dimension: "Loyalty clarity",
        before: "Abstract points balances obscuring actual monetary value.",
        after: "Instant naira-back rewards calculated and deducted right inside the live basket.",
      },
      {
        dimension: "Barcode exceptions",
        before: "Unreadable wrappers halting self-checkout until staff intervene.",
        after: "1-tap manual barcode lookup placed directly beneath the camera frame.",
      },
      {
        dimension: "Receipt durability",
        before: "Thermal paper slips fading before returns or warranty claims arise.",
        after: "Permanent digital VAT receipts archived inside the app and inbox.",
      },
    ],
    outcomesHeading: "Product deliverables and validation targets.",
    outcomes: [
      {
        category: "Checkout UX",
        status: "Delivered",
        title: "Full scan-to-exit product flow",
        detail: "Covers active store selection, barcode scanning, fallback lookup, and cached exit QR.",
      },
      {
        category: "Throughput efficiency",
        status: "Target",
        title: "Faster peak-hour exit times",
        detail: "Structured to benchmark express exit duration against conventional till lanes.",
      },
      {
        category: "Loyalty retention",
        status: "Capability",
        title: "Direct naira-back balance loop",
        detail: "Simple cash savings encourage shoppers to redeem straight on their next basket.",
      },
      {
        category: "Operational reliability",
        status: "Delivered",
        title: "Edge-case aisle resilience",
        detail: "Manual lookup, attendant checks, and online basket sync defined cleanly upfront.",
      },
    ],
    closeLine1: "Building a smarter",
    closeLine2: "retail mobile app",
    closeSub:
      "Replace till bottlenecks and confusing points cards with scan-and-go checkout, instant rewards, and permanent digital receipts.",
    ctaLabel: "Scope a retail app project",
    exploreLabel: "Explore Mobile applications",
  },

  "kestrel-field": {
    practice: "Digital & Technology",
    serviceName: "Custom software",
    serviceSlug: "custom-software",
    clientIndustry: "Industrial Field Ops & Asset Logistics",
    engagementType: "Custom Mobile App & Offline Sync Architecture",
    markets: "Industrial Yards, Depots & Distributed Sites",
    heroHeadline:
      "Offline-first dispatch routing, serial barcode audits, and locked photo-proof sign-offs for distributed teams.",
    desktopImage: "/work/kestrel-field-stage.webp",
    desktopAlt: "Kestrel Field offline operations app showing serial barcode check, route stops, and sign-off",
    mobileImage: "/work/kestrel-field-mobile.webp",
    mobileAlt: "Kestrel Field mobile task screen showing offline queued badge and today's route stops",
    metrics: [
      {
        figure: "0",
        label: "Silent offline data drops",
        note: "Encrypted local SQLite WAL queues persist every job until synced.",
        kind: "Capability",
      },
      {
        figure: "52px",
        label: "Glove-friendly action targets",
        note: "Prevents accidental mis-taps during rapid yard and depot inspections.",
        kind: "Delivered",
      },
      {
        figure: "3-way",
        label: "Locked handover evidence",
        note: "Pairs serial barcode, timestamped seal photo, and supervisor signature.",
        kind: "Delivered",
      },
      {
        figure: "3G",
        label: "Patchy-signal delta sync",
        note: "Idempotent retry keys designed to prevent duplicate stock adjustments.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "Kestrel Field is built for the harsh realities of industrial field engineering, warehouse audits, and spares logistics. Cloud-only mobile tools routinely stall inside metal sheds, remote yards, and patchy 3G corridors — forcing technicians back onto paper clipboards that invite missing serials and costly stock disputes.",
      mandate:
        "Architect a rugged, high-contrast operational app engineered around encrypted offline queuing, serial barcode verification, mandatory seal photos on variance flags, geo-stamped timestamps, and locked supervisor sign-off handovers.",
      scopeLabel: "Project scope",
      scopeValue: "Offline-first dispatch, barcode audits & supervisor sign-off",
    },
    challengesHeading: "Why cloud-only field tools fail outside head office.",
    challenges: [
      {
        num: "01",
        title: "Frozen apps inside low-signal yards and substations",
        body: "Technicians revert to paper sheets when submitting a routine inspection hangs indefinitely on weak cellular coverage.",
      },
      {
        num: "02",
        title: "Missing photo evidence fueling handover disputes",
        body: "Without mandatory seal photos and GPS timestamps attached at variance points, headquarters struggles to verify damages later.",
      },
      {
        num: "03",
        title: "Duplicate stock logs triggered by retrying failed syncs",
        body: "Manual resubmit clicks on flaky networks quietly double-count spares unless idempotent queue keys guard every payload.",
      },
      {
        num: "04",
        title: "Unreadable mobile UIs under bright glare and work gloves",
        body: "Tiny grey icon buttons designed for desk demos slow down audits and increase mis-tap errors on active loading bays.",
      },
    ],
    research: {
      heading: "Designing field software that survives weak networks and long shifts.",
      insights: [
        {
          title: "Explicit queue indicators relieve technician stress",
          body: "Showing “OFFLINE · 3 QUEUED” in crisp amber reassures operators that saved work is safe locally rather than lost.",
        },
        {
          title: "Separate scans from manual overrides permanently",
          body: "Logging barcode reads distinctly from typed serial overrides preserves audit integrity without slowing down damaged-label work.",
        },
        {
          title: "Evidence gating beats post-hoc chasing",
          body: "Requiring a quick seal photo note whenever expected and scanned quantities diverge saves hours of HQ reconciliation calls.",
        },
      ],
      inflectionQuote:
        "If a field app needs perfect 5G to finish a stock handover, technicians will leave it in the van and reach for a clipboard.",
      inflectionAttribution: "Field engineering principle · Kestrel Field",
    },
    strategyHeading: "Four architectural choices for zero-loss operations.",
    strategy: [
      {
        num: "01",
        title: "Encrypted local-first queue",
        body: "Writes every scan, photo note, and signature into local SQLite WAL storage before attempting background delta sync.",
      },
      {
        num: "02",
        title: "High-contrast dispatch routes",
        body: "Groups daily stops by status (Signed off, In progress, Queued) inside rugged steel-navy and safety-amber visual hierarchy.",
      },
      {
        num: "03",
        title: "Gated variance photo proof",
        body: "Automatically stamps GPS coordinates and time onto seal photos and requires a note whenever counts diverge.",
      },
      {
        num: "04",
        title: "Locked supervisor sign-off",
        body: "Captures finger signatures beside concise item summaries before queueing idempotent server synchronization.",
      },
    ],
    solutionHeading: "Digital solution and audit flows.",
    galleryViews: [
      {
        id: "stage",
        label: "Field Ops Hero Stage",
        src: "/work/kestrel-field-stage.webp",
        alt: "Kestrel Field offline mobile app showing serial scan, route list, and supervisor signature",
        caption:
          "Three-screen operational workflow uniting offline dispatch tracking, serial + seal verification, and locked sign-off.",
        businessReason:
          "Replaces vulnerable paper clipboards with traceable, dispute-proof handover records.",
      },
      {
        id: "flow",
        label: "3-Step Audit Flow",
        src: "/work/kestrel-field-flow.webp",
        alt: "Kestrel Field 3-step sequence from offline dispatch to barcode scan and supervisor sign-off",
        caption:
          "Clear progression guiding field engineers from assigned yard stops through verified serial capture to final lock.",
        businessReason:
          "Keeps multi-site stock audits consistent across experienced supervisors and newly onboarded crews.",
      },
      {
        id: "system",
        label: "Industrial System & Sync",
        src: "/work/kestrel-field-system.webp",
        alt: "Kestrel Field industrial colour palette, SQLite sync queue, and variance gating rules",
        caption:
          "Glove-friendly 52px tokens, encrypted local WAL queue status, idempotent retry safety, and GPS-stamped photo provenance.",
        businessReason:
          "Eliminates silent sync losses and duplicate warehouse records across patchy industrial corridors.",
      },
    ],
    designSystem: {
      heading: "Rugged industrial contrast readable across yards and basements.",
      rationale:
        "Steel navy delivers calm structure, safety amber marks active offline queues and primary actions, concrete light prevents muddying in daylight, and carbon black anchors signatures and codes.",
      swatches: [
        { name: "Steel Navy", hex: "#101828", role: "Dispatch header & authority" },
        { name: "Safety Amber", hex: "#F59E0B", role: "Offline badge & scan CTAs" },
        { name: "Concrete Light", hex: "#F3F5F8", role: "Daylight task surface" },
        { name: "Carbon Black", hex: "#0B0F17", role: "High-contrast audit ink" },
      ],
      typeSpecimen: {
        family: "System Geometric Sans · Industrial Readout",
        sample: "SN: KF-8824-NG-09 · Scanned: 2 ✓",
        meta: "Tabular serial formatting speeds visual cross-checks against physical rack plates.",
      },
      principles: [
        { icon: "database", text: "Local SQLite WAL offline queue" },
        { icon: "shieldCheck", text: "Variance requires photo proof" },
        { icon: "lock", text: "Idempotent sync prevents duplicates" },
      ],
    },
    journeyHeading: "From arriving at a dead-zone depot to locked HQ audit sync.",
    journey: [
      {
        step: "01",
        stage: "Open Offline Dispatch",
        mindset: "Technician arrives at a substation with weak or zero mobile data.",
        uxDecision: "Clear OFFLINE · 3 QUEUED indicator above assigned stops and due windows.",
        frictionRemoved: "Eliminates waiting for cloud refresh before beginning morning inspections.",
      },
      {
        step: "02",
        stage: "Scan & Capture Seal",
        mindset: "Operator must confirm exact rack module serials and physical condition quickly.",
        uxDecision: "Serial confirmation card paired with timestamped seal photo capture box.",
        frictionRemoved: "Replaces handwritten serial logs prone to transposing digits.",
      },
      {
        step: "03",
        stage: "Gate Any Variance",
        mindset: "Mismatched stock count needs evidence before blame falls on the wrong team.",
        uxDecision: "Required photo note attached automatically whenever scanned != expected.",
        frictionRemoved: "Cuts post-handover investigation loops between warehouse and site teams.",
      },
      {
        step: "04",
        stage: "Sign & Delta Sync",
        mindset: "Supervisor signs off once and trusts the record arrives intact at HQ.",
        uxDecision: "Audit summary + signature canvas feeding encrypted idempotent retry queue.",
        frictionRemoved: "Ends lost clipboards and prevents duplicate server writes on reconnect.",
      },
    ],
    technology: {
      heading: "Offline-first engineering built for distributed operations.",
      summary:
        "Specified around encrypted local storage, idempotent delta synchronization, and clear separation between automated barcode scans and manual overrides.",
      stack: [
        "Encrypted SQLite WAL",
        "Idempotent Sync Keys",
        "Delta Background Retry",
        "Barcode Serial Scanner",
        "GPS + Timestamp Stamp",
        "Signature Lock Canvas",
        "Variance Proof Gating",
        "52px Glove-Ready UI",
      ],
      standards: [
        {
          title: "Zero silent loss",
          detail: "Every completed handover persists encrypted locally until HQ confirms receipt.",
        },
        {
          title: "Audit-separated inputs",
          detail: "Flags barcode scans separately from typed serial overrides for supervisor review.",
        },
        {
          title: "Patchy-3G resilience",
          detail: "Compact delta payloads resume seamlessly whenever brief signal appears.",
        },
        {
          title: "Transparent validation scope",
          detail: "Deliverables distinguish completed product architecture from target live benchmarks — zero fabricated fleet accuracy claims.",
        },
      ],
    },
    transformationHeading: "Before and after: field operations workflow.",
    transformation: [
      {
        dimension: "Network dependency",
        before: "Cloud-only forms freezing whenever industrial yards lose 4G signal.",
        after: "Local SQLite WAL storage saving every scan safely with visible queue counts.",
      },
      {
        dimension: "Evidence capture",
        before: "Paper checklists lacking photos, timestamps, or GPS proof at handover.",
        after: "Geo-stamped seal photos enforced automatically whenever stock counts diverge.",
      },
      {
        dimension: "Sync integrity",
        before: "Manual retries duplicating warehouse adjustments on flaky connections.",
        after: "Idempotent retry keys guaranteeing each signed audit writes exactly once.",
      },
      {
        dimension: "Field ergonomics",
        before: "Small desk-style icons slowing down glove-wearing depot staff.",
        after: "52px high-contrast steel-navy and safety-amber action controls.",
      },
    ],
    outcomesHeading: "Product deliverables and validation targets.",
    outcomes: [
      {
        category: "Operational efficiency",
        status: "Delivered",
        title: "Offline-first dispatch & audit UX",
        detail: "Complete workflow spanning route stops, barcode scans, photo proof, and signatures.",
      },
      {
        category: "Data accuracy",
        status: "Target",
        title: "Patchy-signal sync validation",
        detail: "Structured to benchmark zero-duplicate sync reliability across 3G industrial routes.",
      },
      {
        category: "Accountability",
        status: "Delivered",
        title: "Tamper-resistant handover trail",
        detail: "Pairs GPS/timestamped photos with distinct scan versus override audit flags.",
      },
      {
        category: "Scalability",
        status: "Capability",
        title: "Multi-site team rollout kit",
        detail: "Consistent status language keeps HQ supervisors and field crews aligned instantly.",
      },
    ],
    closeLine1: "Building custom",
    closeLine2: "operations software",
    closeSub:
      "Replace fragile paper clipboards and stalled cloud forms with offline-first tools built around how your field teams actually work.",
    ctaLabel: "Scope custom software",
    exploreLabel: "Explore Custom software",
  },

  ember: {
    practice: "Digital & Technology",
    serviceName: "Mobile applications",
    serviceSlug: "mobile-applications",
    clientIndustry: "Faith, Daily Habit & Community Mobile App",
    engagementType: "Android App Design & Community Experience",
    markets: "Free Android · Individual Readers, Friends & Church Groups",
    heroHeadline:
      "Making daily Bible reading effortless to log, rewarding to sustain, and natural to share with church groups and friends.",
    desktopImage: "/work/ember-stage.webp",
    desktopAlt: "Ember Android app showing church group check-ins, daily streak logging, and WhatsApp Status share card",
    mobileImage: "/work/ember-mobile.webp",
    mobileAlt: "Ember Android home screen with 14-day streak flame, reading pace, and chapter check-off",
    metrics: [
      {
        figure: "Free",
        label: "Core Android experience",
        note: "Chapter logging, streaks, medals, groups, and Status sharing stay paywall-free.",
        kind: "Delivered",
      },
      {
        figure: "1-tap",
        label: "Chapter logging flow",
        note: "Records daily chapters in seconds so busy mornings never stall the streak.",
        kind: "Delivered",
      },
      {
        figure: "9:16",
        label: "WhatsApp Status image cards",
        note: "Exports crisp shareable cards for streaks, medals, and the Verse of the Day.",
        kind: "Capability",
      },
      {
        figure: "Group",
        label: "Organic church-circle growth",
        note: "Cheers and gentle nudges designed to drive word-of-mouth group retention.",
        kind: "Target",
      },
    ],
    overview: {
      summary:
        "Ember is a free Android app built to solve a familiar consistency gap: millions of readers want to stay rooted in the Bible every day, yet most reading apps bury simple progress behind heavy menus, cluttered social feeds, and isolating solo plans. Ember strips daily reading back to what actually keeps the habit alive — fast chapter logging, visible streaks, gentle reminders at the reader’s chosen hour, earned milestone medals, encouraging church or friend groups, and one-tap WhatsApp Status image sharing.",
      mandate:
        "Shape a warm, friction-free Android product experience where logging a chapter takes seconds, group accountability feels encouraging rather than noisy, and sharing streaks, medals, or the Verse of the Day naturally invites more friends into the circle.",
      scopeLabel: "Project scope",
      scopeValue: "Free Android app · Habit tracking, reading groups & 9:16 Status sharing",
    },
    challengesHeading: "Why daily Bible reading habits fade after the first few weeks.",
    challenges: [
      {
        num: "01",
        title: "Slow, menu-heavy logging breaking morning momentum",
        body: "When recording two completed chapters requires multiple taps and loading screens, tired readers close the app and forget to return.",
      },
      {
        num: "02",
        title: "Solo reminders easy to swipe away and ignore",
        body: "Generic alerts with no community presence feel mechanical, making it effortless to postpone reading until tomorrow becomes next month.",
      },
      {
        num: "03",
        title: "Accountability features turning guilt-heavy or noisy",
        body: "Loud chat spam and harsh miss notifications discourage church and friend circles from sticking together over months.",
      },
      {
        num: "04",
        title: "No effortless way to share milestones where friends already are",
        body: "Copying raw verse text or cropping phone screenshots loses the warmth and visual identity that makes sharing on WhatsApp Status inviting.",
      },
    ],
    research: {
      heading: "What keeps a devotional habit consistent week after week.",
      insights: [
        {
          title: "Speed beats feature bloat during quiet mornings",
          body: "Logging chapters right from the opening card in seconds respects the reader’s actual devotion time instead of competing with it.",
        },
        {
          title: "Warm peer presence multiplies follow-through",
          body: "Seeing who in your church circle has read today — paired with light cheers and rate-limited gentle nudges — sustains consistency far better than solo alerts.",
        },
        {
          title: "Shareable cards turn habit pride into organic discovery",
          body: "Purpose-built 9:16 images for streaks, medals, and the Verse of the Day meet readers directly on WhatsApp Status where friends and families already gather.",
        },
      ],
      inflectionQuote:
        "Make the daily log feel effortless, keep the group warm and encouraging, and let every milestone travel naturally to WhatsApp Status.",
      inflectionAttribution: "Product retention principle · Ember",
    },
    strategyHeading: "Four product pillars sustaining daily devotion and sharing.",
    strategy: [
      {
        num: "01",
        title: "Seconds-fast logging & custom pace",
        body: "Readers set their preferred daily chapter pace and check off today’s chapters directly from the home card to keep their streak alive.",
      },
      {
        num: "02",
        title: "Chosen-time reminders & medals",
        body: "Schedules gentle alerts strictly at the reader’s selected hour and rewards consistency with earned milestone medals (7, 14, 30, and 100 days).",
      },
      {
        num: "03",
        title: "Church & friend reading groups",
        body: "Shows who has read today at a glance with one-tap Cheer reactions and rate-limited gentle nudges that keep groups warm, never spammy.",
      },
      {
        num: "04",
        title: "Native WhatsApp Status cards",
        body: "Renders crisp on-device 9:16 image cards for daily streaks, milestone medals, and the Verse of the Day ready for one-tap sharing.",
      },
    ],
    solutionHeading: "Digital solution and Android experience.",
    galleryViews: [
      {
        id: "stage",
        label: "Android Hero Stage",
        src: "/work/ember-stage.webp",
        alt: "Ember three-screen Android showcase featuring church group, daily streak home, and WhatsApp Status card",
        caption:
          "Three-screen showcase uniting quick daily chapter logging, church reading group check-ins, and 9:16 WhatsApp Status cards.",
        businessReason:
          "Communicates Ember’s complete personal-to-social loop at a glance — effortless habit tracking feeding organic peer sharing.",
      },
      {
        id: "flow",
        label: "Habit & Share Flow",
        src: "/work/ember-flow.webp",
        alt: "Ember three-step Android flow from logging chapters to cheering a group and sharing to WhatsApp Status",
        caption:
          "Core daily loop: log chapters in seconds, see and encourage your reading group, then share a streak, medal, or Verse of the Day.",
        businessReason:
          "Creates a natural, low-friction retention and referral loop without forcing noisy social feeds or paid ads.",
      },
      {
        id: "system",
        label: "Palette & Retention Rules",
        src: "/work/ember-system.webp",
        alt: "Ember design system showing warm flame and parchment palette, gentle nudge rules, and 9:16 exporter",
        caption:
          "Warm parchment and ember tokens paired with rate-limited nudge rules, milestone medal tiers, and on-device 1080×1920 image rendering.",
        businessReason:
          "Protects community trust and keeps the app lightweight, free, and fast across everyday Android devices.",
      },
    ],
    designSystem: {
      heading: "Warm parchment and ember contrast built for morning quiet.",
      rationale:
        "Parchment ivory softens early-morning screen glare, warm charcoal frames the daily streak clearly, ember flame anchors active progress and logging taps, and soft gold celebrates earned milestone medals.",
      swatches: [
        { name: "Ember Flame", hex: "#E85D26", role: "Streak flame & log actions" },
        { name: "Warm Charcoal", hex: "#181412", role: "Streak card & typography" },
        { name: "Parchment Ivory", hex: "#FAF6F0", role: "Calm devotional canvas" },
        { name: "Soft Gold", hex: "#EAB308", role: "Milestone medals & honours" },
      ],
      typeSpecimen: {
        family: "System Android Sans · Warm Devotional Scale",
        sample: "14 days alive. Read together.",
        meta: "Balanced hierarchy keeps streak counts unmistakable while scripture verses breathe cleanly.",
      },
      principles: [
        { icon: "flame", text: "Keep the daily flame effortless" },
        { icon: "users", text: "Cheer first, gentle nudges only" },
        { icon: "sparkles", text: "Designed to share on WhatsApp" },
      ],
    },
    journeyHeading: "From a morning reminder to encouraging the whole group.",
    journey: [
      {
        step: "01",
        stage: "Arrive on Time",
        mindset: "Reader opens Ember right at their chosen morning or evening reminder hour.",
        uxDecision: "Clean home screen displaying the 14-day flame streak, reading pace, and today’s chapters.",
        frictionRemoved: "Eliminates menu hunting so the next action is unmistakable in one glance.",
      },
      {
        step: "02",
        stage: "Log in Seconds",
        mindset: "User finished reading and simply wants credit logged fast.",
        uxDecision: "Single-tap chapter checkmark updating the weekly row and medal progress immediately.",
        frictionRemoved: "Replaces sluggish forms with instant, rewarding visual feedback.",
      },
      {
        step: "03",
        stage: "Encourage Your Circle",
        mindset: "Reader checks whether friends or church group members have read today.",
        uxDecision: "Group progress bar with one-tap Cheer reactions and gentle rate-limited nudges.",
        frictionRemoved: "Sustains warm accountability without turning reading into a noisy chat room.",
      },
      {
        step: "04",
        stage: "Share to Status",
        mindset: "A streak milestone, medal, or meaningful verse feels worth sharing naturally.",
        uxDecision: "On-device 9:16 image card exported straight to WhatsApp Status via Android share sheet.",
        frictionRemoved: "Removes manual screenshotting and turns daily joy into organic friend invites.",
      },
    ],
    technology: {
      heading: "Lightweight Android architecture engineered for everyday devices.",
      summary:
        "Designed to run smoothly and freely on Android phones with local-first logging, exact chosen-time notifications, and zero-lag on-device Status image export.",
      stack: [
        "Android Native UX",
        "Local-First Chapter Log",
        "Custom Pace Scheduler",
        "Exact-Time Reminders",
        "Milestone Medal Engine",
        "Group Check-In Sync",
        "Rate-Limited Nudges",
        "On-Device 9:16 Renderer",
      ],
      standards: [
        {
          title: "Free, accessible core",
          detail: "Chapter logging, streaks, medals, groups, and Status sharing stay free with zero paywall barriers.",
        },
        {
          title: "Respectful notification cadence",
          detail: "Reminders fire strictly at the user’s chosen time, and group nudges are capped to stay encouraging.",
        },
        {
          title: "Zero-watermark verse focus",
          detail: "Exported 1080×1920 Status cards keep scripture, streak, and medal clean and legible.",
        },
        {
          title: "Transparent validation scope",
          detail: "Deliverables distinguish shipped UX architecture from target live metrics — zero fabricated download claims.",
        },
      ],
    },
    transformationHeading: "Before and after: daily reading experience.",
    transformation: [
      {
        dimension: "Daily chapter logging",
        before: "Multi-screen forms and sluggish reading plans slowing down busy mornings.",
        after: "One-tap chapter check-offs updating the daily streak and weekly dots in seconds.",
      },
      {
        dimension: "Accountability loop",
        before: "Isolating solo notifications easy to dismiss and forget.",
        after: "Warm friend and church groups with live check-ins, Cheer taps, and gentle nudges.",
      },
      {
        dimension: "Habit motivation",
        before: "Flat checklists offering no recognition across multi-week consistency.",
        after: "Custom reading pace paired with earned milestone medals (7, 14, 30, and 100 days).",
      },
      {
        dimension: "Organic sharing",
        before: "Raw copied text or awkward cropped screenshots shared manually.",
        after: "Crisp on-device 9:16 image cards built directly for WhatsApp Status.",
      },
    ],
    outcomesHeading: "Product deliverables and validation targets.",
    outcomes: [
      {
        category: "Habit simplicity",
        status: "Delivered",
        title: "One-tap logging & pace system",
        detail: "Covers daily streak tracking, chosen-time reminders, and earned milestone medal flows.",
      },
      {
        category: "Community retention",
        status: "Delivered",
        title: "Church & friends group UX",
        detail: "Pairs clear daily read status with encouraging cheers and rate-limited gentle nudges.",
      },
      {
        category: "Organic acquisition",
        status: "Capability",
        title: "WhatsApp Status 9:16 card engine",
        detail: "Turns streaks, medals, and the Verse of the Day into native shareable images.",
      },
      {
        category: "Long-term consistency",
        status: "Target",
        title: "Group vs. solo streak durability",
        detail: "Structured to benchmark 30-day active streaks across group readers versus solo accounts.",
      },
    ],
    closeLine1: "Building a habit-forming",
    closeLine2: "Android mobile app",
    closeSub:
      "Turn simple daily routines into warm, rewarding community experiences designed to grow naturally through real sharing.",
    ctaLabel: "Scope an Android app project",
    exploreLabel: "Explore Mobile applications",
  },

  lovi: {
    practice: "Digital & Technology",
    serviceName: "Mobile applications",
    serviceSlug: "mobile-applications",
    clientIndustry: "AI Skincare, Personal Wellness & Consumer Health",
    engagementType: "iOS & Android App · AI Scanner & Routine Platform",
    markets: "Global · iOS & Android (Android 9+)",
    heroHeadline:
      "Turning confusing ingredient labels and trial-and-error skincare into unbiased, personalised daily care.",
    desktopImage: "/work/lovi-stage.webp",
    desktopAlt: "Lovi AI skincare app showing facial scan mapping, SkinID morning ritual, and product fit score",
    mobileImage: "/work/lovi-mobile.webp",
    mobileAlt: "Lovi mobile home screen showing SkinID profile, morning ritual steps, and daily skin check-in",
    metrics: [
      {
        figure: "11+",
        label: "Visible skin traits mapped",
        note: "Pigmentation, pores, redness, wrinkles, acne, scars, texture, and dryness.",
        kind: "Capability",
      },
      {
        figure: "100%",
        label: "Brand-independent scoring",
        note: "No brand affiliation — fit percentages and alternatives stay impartial.",
        kind: "Delivered",
      },
      {
        figure: "4.4★",
        label: "Google Play rating",
        note: "Across 642 reviews and 50K+ downloads on Android 9+ devices.",
        kind: "Delivered",
      },
      {
        figure: "4",
        label: "Safety registries cited",
        note: "Ingredient evaluations reference ECHA, FDA, TGA, and CIR standards.",
        kind: "Capability",
      },
    ],
    overview: {
      summary:
        "Lovi is an AI-powered personal skincare scanner and routine companion built for iOS and Android (50K+ Google Play downloads, 4.4★ rating across 642 reviews, v2.0.0). Skincare buyers regularly face sponsored recommendations, dense INCI ingredient lists, and zero clarity on whether a cleanser or serum actually suits sensitive or changing skin. Lovi addresses that uncertainty through a guided SkinID interview, camera face scan, brand-independent product fit scores, personalised Morning and Evening rituals, and monthly Jan–Dec skin progress tracking.",
      mandate:
        "Present complex ingredient science, facial mapping, and multi-step skincare guidance inside a calm, approachable mobile experience — while maintaining an explicit non-diagnostic boundary and transparent product independence.",
      scopeLabel: "Project scope",
      scopeValue: "iOS & Android · SkinID scanner, fit scoring, routines & AI assistant",
    },
    challengesHeading: "Why everyday skincare buyers struggle to trust what they put on their face.",
    challenges: [
      {
        num: "01",
        title: "Dense ingredient lists hiding safety and irritation risks",
        body: "Most shoppers cannot tell whether Niacinamide, Retinol, or citrus extracts suit sensitive skin or pregnancy without hours of confusing searches.",
      },
      {
        num: "02",
        title: "Sponsored social advice creating costly trial-and-error",
        body: "When influencers promote conflicting routines, buyers purchase expensive bottles that never match their actual skin profile.",
      },
      {
        num: "03",
        title: "No clear way to track whether a routine actually helps",
        body: "Subtle changes in texture, redness, or pigmentation are hard to judge from memory without structured monthly timeline photos and daily check-ins.",
      },
      {
        num: "04",
        title: "Blurring wellness guidance with medical diagnosis",
        body: "Consumer skincare scanners lose credibility fast when apps overclaim clinical authority or fail to separate cosmetic guidance from dermatology.",
      },
    ],
    research: {
      heading: "What makes a personal skincare app genuinely dependable.",
      insights: [
        {
          title: "One percentage score beats raw chemical encyclopedias",
          body: "Leading with a clear “fit to you” percentage backed by skin type fit, effectiveness, and ingredient safety sub-scores turns scanning into instant clarity.",
        },
        {
          title: "Independence drives repeat scanning before purchase",
          body: "Committing to zero brand affiliation — and ranking alternatives by Expert choice, Value for money, and Best rating — protects long-term shopper trust.",
        },
        {
          title: "Transparent upsell pacing protects subscription trust",
          body: "Public Play Store feedback highlights how critical calm, clearly skippable add-on flows are for preserving positive post-checkout sentiment.",
        },
      ],
      inflectionQuote:
        "Show buyers an unbiased fit score right in the aisle, explain every ingredient plainly, and keep medical boundaries unmistakable.",
      inflectionAttribution: "Product trust principle · Lovi",
    },
    strategyHeading: "Four product pillars uniting skin clarity and daily self-care.",
    strategy: [
      {
        num: "01",
        title: "SkinID interview & face mapping",
        body: "Pairs a guided onboarding interview with a dotted facial scan covering 11+ visible skin characteristics to create a personal SkinID profile.",
      },
      {
        num: "02",
        title: "Independent fit-score scanner",
        body: "Scans skincare products, cosmetics, ingredients, and shampoos — scoring skin type fit, effectiveness, and safety with zero brand affiliation.",
      },
      {
        num: "03",
        title: "Personalised routines & timeline",
        body: "Builds step-by-step Morning and Evening rituals paired with daily skin-feeling check-ins and Jan–Dec monthly photo progress tracking.",
      },
      {
        num: "04",
        title: "24/7 AI assistant & medical oversight",
        body: "Connects users to a 24/7 AI skincare assistant supported by a 5-person Medical Board while referencing ECHA, FDA, TGA, and CIR safety registries.",
      },
    ],
    solutionHeading: "Digital solution and mobile experience.",
    galleryViews: [
      {
        id: "stage",
        label: "Mobile Hero Stage",
        src: "/work/lovi-stage.webp",
        alt: "Lovi three-screen showcase featuring facial scan mapping, SkinID morning ritual, and product fit score",
        caption:
          "Three-screen showcase connecting dotted facial mapping, daily Morning Ritual tracking, and brand-independent product fit scoring.",
        businessReason:
          "Communicates the complete scan-to-routine value loop immediately so new visitors understand why the app earns daily opens.",
      },
      {
        id: "flow",
        label: "Scan-to-Ritual Flow",
        src: "/work/lovi-flow.webp",
        alt: "Lovi three-step journey from face scan SkinID to product fit score and daily ritual checklist",
        caption:
          "Guided progression: map visible traits into a SkinID, check any product’s percentage fit score, and track Morning and Evening rituals.",
        businessReason:
          "Bridges one-off aisle scanning with recurring daily routine engagement and long-term subscription value.",
      },
      {
        id: "system",
        label: "Palette & Safety Rules",
        src: "/work/lovi-system.webp",
        alt: "Lovi design system showing periwinkle and indigo palette, ECHA/FDA/TGA/CIR safety checks, and independence rules",
        caption:
          "Calm editorial palette paired with non-medical boundaries, regulatory registry references, and zero-affiliation alternative ranking.",
        businessReason:
          "Establishes consumer credibility and clear regulatory positioning across sensitive-skin and pregnancy-safe recommendations.",
      },
    ],
    designSystem: {
      heading: "Calm editorial wellness balanced with clinical scoring legibility.",
      rationale:
        "Lavender mist creates a gentle self-care canvas, deep indigo frames the facial scanner with focus, periwinkle blue anchors actions, and emerald green signals positive fit-to-you safety scores immediately.",
      swatches: [
        { name: "Periwinkle Blue", hex: "#5163FF", role: "Primary actions & highlights" },
        { name: "Deep Indigo", hex: "#151581", role: "Scanner frame & headers" },
        { name: "Lavender Mist", hex: "#F6F6FA", role: "Soft editorial background" },
        { name: "Emerald Fit", hex: "#1B8F6E", role: "Fit score & safety badges" },
      ],
      typeSpecimen: {
        family: "Rebond & Apfel Grotezk · Editorial Pairing",
        sample: "Skin care that feels like self care.",
        meta: "Generous 40px-rounded surfaces keep ingredient science warm, calm, and scannable on phones.",
      },
      principles: [
        { icon: "shieldCheck", text: "Explicitly non-diagnostic tool" },
        { icon: "checkCircle", text: "100% brand-independent scoring" },
        { icon: "sparkles", text: "Sensitive & pregnancy-safe flags" },
      ],
    },
    journeyHeading: "From aisle uncertainty to a steady, personalised daily ritual.",
    journey: [
      {
        step: "01",
        stage: "Build SkinID Profile",
        mindset: "New user wants guidance matched to their real skin rather than generic skin-type labels.",
        uxDecision: "Guided interview paired with dotted facial mapping across 11+ visible characteristics.",
        frictionRemoved: "Replaces vague quizzes with a clear SkinID focusing on pigmentation, texture, and pores.",
      },
      {
        step: "02",
        stage: "Scan Any Product",
        mindset: "Shopper stands holding a cream or shampoo wondering if it is worth buying.",
        uxDecision: "Instant percentage fit pill breaking down skin type fit, effectiveness, and INCI safety.",
        frictionRemoved: "Eliminates deciphering chemical labels in store aisles or trusting sponsored reviews.",
      },
      {
        step: "03",
        stage: "Compare Alternatives",
        mindset: "User sees a low fit or patch-test flag and wants a better unbiased swap.",
        uxDecision: "Independent alternatives tagged by Expert choice, Value for money, and Best rating.",
        frictionRemoved: "Turns rejected products into confident, brand-neutral purchase decisions.",
      },
      {
        step: "04",
        stage: "Track Monthly Rituals",
        mindset: "Subscriber wants visible proof that consistency is paying off over months.",
        uxDecision: "Morning/Evening checklists, daily skin-feeling check-ins, and Jan–Dec photo timeline.",
        frictionRemoved: "Keeps ongoing progress tangible between seasonal shifts and routine tweaks.",
      },
    ],
    technology: {
      heading: "Cross-platform mobile intelligence with clear safety boundaries.",
      summary:
        "Built across iOS and Android (Android 9+) combining camera-based mapping, ingredient safety lookup, encrypted transit, and a 24/7 AI skincare assistant.",
      stack: [
        "iOS & Android (9+)",
        "Facial Mapping Scanner",
        "INCI Safety Engine",
        "ECHA / FDA / TGA / CIR",
        "SkinID Profile Graph",
        "Morning/Evening Rituals",
        "Jan–Dec Photo Timeline",
        "24/7 AI Assistant",
      ],
      standards: [
        {
          title: "Encrypted in transit",
          detail: "Google Play Data Safety declares encrypted transmission and zero third-party data sharing.",
        },
        {
          title: "Non-medical clarity",
          detail: "States plainly inside the flow that the app is not a diagnostic tool or medical device.",
        },
        {
          title: "Clinical advisory board",
          detail: "Supported by a 5-person Medical Board guiding ingredient safety and sensitive-skin logic.",
        },
        {
          title: "Transparent validation scope",
          detail: "Cites verified public store details (4.4★, 642 reviews, 50K+ downloads) with zero fabricated lifts.",
        },
      ],
    },
    transformationHeading: "Before and after: personal skincare discovery.",
    transformation: [
      {
        dimension: "Product evaluation",
        before: "Guessing from tiny INCI ingredient print and sponsored social reviews.",
        after: "Independent percentage fit score split across skin type fit, effectiveness, and safety.",
      },
      {
        dimension: "Personalisation",
        before: "Generic oily/dry advice ignoring sensitivity, pregnancy, or combined concerns.",
        after: "SkinID interview and facial scan tracking 11+ visible characteristics per profile.",
      },
      {
        dimension: "Routine consistency",
        before: "Unstructured products forgotten after a week with no baseline photo trail.",
        after: "Step-by-step Morning/Evening checklists, skin-feeling check-ins, and Jan–Dec timeline.",
      },
      {
        dimension: "Trust & boundaries",
        before: "Consumer wellness apps blurring cosmetic tips with medical claims.",
        after: "Regulatory-referenced ingredient checks paired with an explicit non-diagnostic notice.",
      },
    ],
    outcomesHeading: "Verified presence and product capabilities.",
    outcomes: [
      {
        category: "Market validation",
        status: "Delivered",
        title: "4.4★ rating · 50K+ downloads",
        detail: "Verified Google Play traction across 642 reviews with active v2.0.0 releases.",
      },
      {
        category: "Consumer trust",
        status: "Delivered",
        title: "100% independent fit scoring",
        detail: "Scores products and ranks alternatives impartially with zero brand affiliation.",
      },
      {
        category: "Retention capability",
        status: "Capability",
        title: "Daily rituals & AI assistant",
        detail: "Connects scanning directly to Morning/Evening checklists, timeline photos, and 24/7 Q&A.",
      },
      {
        category: "Monetisation clarity",
        status: "Target",
        title: "Friction-free upgrade pacing",
        detail: "Streamlining post-checkout add-on prompts addresses visible Play Store review friction.",
      },
    ],
    closeLine1: "Building an AI-powered",
    closeLine2: "consumer mobile app",
    closeSub:
      "Turn complex personalisation, computer-vision scanning, and safety rules into a calm mobile experience shoppers trust every day.",
    ctaLabel: "Scope a mobile app project",
    exploreLabel: "Explore Mobile applications",
  },

  "sevora-serum": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Skincare & Botanical Beauty",
    engagementType: "AI Video Production · Macro Product Commercial",
    markets: "Paid Social, Product Launch & Web Hero",
    heroHeadline:
      "Replacing flat bottle packshots with macro condensation lighting and brushed-gold botanical cinema.",
    heroVideo: { src: reels[0], poster: "/reel/0.webp" },
    desktopImage: "/reel/0.webp",
    desktopAlt: "Sévora Botanical Serum commercial film with frosted green glass and gold glint",
    mobileImage: "/reel/0.webp",
    mobileAlt: "Sévora Botanical Serum mobile poster frame",
    metrics: [
      { figure: "16:9", label: "Master cinema film", note: "Delivered with looping playback and crisp poster extraction.", kind: "Delivered" },
      { figure: "0–3s", label: "Muted sensory hook", note: "Condensation, foliage depth, and gold glint communicate texture immediately.", kind: "Capability" },
      { figure: "1", label: "Unified studio look", note: "Replaces costly liquid-table rental, rigging, and reshoot scheduling.", kind: "Delivered" },
      { figure: "A/B", label: "Opening hook benchmark", note: "Ready to split-test macro glass reveal against benefit-led title cards.", kind: "Target" },
    ],
    overview: {
      summary:
        "Sévora Botanical Serum showcases how AI-directed commercial production elevates an unfamiliar beauty bottle into tactile, sensory proof. Instead of competing inside crowded social feeds with static white packshots, the film leads with frosted emerald glass, natural water droplets, drifting botanical shadows, and a crisp metallic highlight across the cap.",
      mandate:
        "Deliver a studio-grade skincare commercial built to hold attention on mute, communicate hydration purity visually without dense ad copy, and supply clean frame extracts for landing pages and paid tests.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Full MP4 film & key-frame stills",
    },
    challengesHeading: "Why flat skincare ads struggle to earn trust on fast feeds.",
    challenges: [
      { num: "01", title: "Sterile packshots failing to communicate formula feel", body: "Static cutouts show packaging shape but leave shoppers guessing whether a serum feels watery, oily, or heavy." },
      { num: "02", title: "High physical cost of macro liquid-table shoots", body: "Condensation misting, lighting sweeps, and botanical sets routinely consume weeks and heavy studio budgets." },
      { num: "03", title: "Muted autoplay killing copy-dependent intros", body: "Opening voiceovers lose attention on phones before the product label or visual mood ever registers." },
      { num: "04", title: "Slow creative iteration for seasonal product drops", body: "Waiting on reshoots prevents marketing teams from testing fresh lighting moods across audiences." },
    ],
    research: {
      heading: "Visual cues that signal botanical purity in under two seconds.",
      insights: [
        { title: "Surface texture answers hydration doubts", body: "Fine water beads gliding across cool frosted glass convey lightweight moisture faster than ad headlines." },
        { title: "Warm-metal rim glints elevate perceived value", body: "A single brushed-gold specular sweep frames the bottle as flagship prestige without cluttered props." },
        { title: "Readable centred labels survive social crops", body: "Holding strong cream contrast against deep emerald keeps Sévora legible across wide and mobile frames." },
      ],
      inflectionQuote:
        "When the bottle looks cold, dewy, and tactile in the first second, shoppers pause before a single claim appears.",
      inflectionAttribution: "Commercial direction note · Sévora Botanical Serum",
    },
    strategyHeading: "Four production decisions shaping the serum film.",
    strategy: [
      { num: "01", title: "Deep botanical palette", body: "Anchors contrast in forest green glass and dark foliage so the cream wordmark pops sharply." },
      { num: "02", title: "Macro droplet physics", body: "Places fine condensation directly over the bottle face to telegraph lightweight hydration visually." },
      { num: "03", title: "Controlled gold rim glint", body: "Times a subtle horizontal sheen across the brushed brass cap to draw the eye straight down to the label." },
      { num: "04", title: "Clean multi-frame delivery", body: "Outputs the looping MP4 master alongside crisp opening and mid-sequence frames for landing headers." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/reel/0.webp", videoSrc: reels[0], alt: "Sévora Botanical Serum looping commercial video", caption: "Master AI-generated commercial film highlighting frosted glass, botanical depth, and metallic cap glint.", businessReason: "Demonstrates sensory product quality directly on launch pages without waiting for a physical studio build." },
      { id: "open", label: "Opening Frame · 0s", src: poster(reels[0], 0, 1400), alt: "Sévora Botanical Serum opening frame at zero seconds", caption: "Opening composition locking immediate bottle silhouette, foliage framing, and brand legibility.", businessReason: "Acts as a thumb-stop thumbnail across autoplay feeds, playlists, and homepage hero embeds." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(reels[0], 4, 1400), alt: "Sévora Botanical Serum mid-sequence frame at four seconds", caption: "Mid-film frame showcasing lighting continuity, condensation clarity, and balanced negative space.", businessReason: "Supplies ready-made editorial stills for paid carousels, email banners, and storefront headers." },
    ],
    designSystem: {
      heading: "Botanical depth framed by quiet metallic warmth.",
      rationale: "Dark forest glass establishes calm luxury, emerald midtones signal natural origin, brushed gold rewards close inspection, and soft cream keeps typography unmistakable.",
      swatches: [
        { name: "Deep Botanical", hex: "#0F2421", role: "Shadowed backdrop" },
        { name: "Emerald Glass", hex: "#28584B", role: "Hero bottle tone" },
        { name: "Brushed Gold", hex: "#C8A96B", role: "Cap & rim highlight" },
        { name: "Label Cream", hex: "#EDEAE1", role: "Wordmark contrast" },
      ],
      typeSpecimen: { family: "Classic Editorial Serif · Macro Label", sample: "SÉVORA — Botanical Serum.", meta: "High-contrast serif proportions stay legible through soft water condensation." },
      principles: [
        { icon: "sparkles", text: "Texture proves hydration on mute" },
        { icon: "eye", text: "Label clear from frame zero" },
        { icon: "target", text: "Built to test against packshots" },
      ],
    },
    journeyHeading: "From muted scroll to sensory brand recall.",
    journey: [
      { step: "01", stage: "Earn the Pause", mindset: "Beauty shopper skims quickly past routine bottle cutouts.", uxDecision: "Deep green glass contrasted with drifting leaves and sharp gold glint.", frictionRemoved: "Breaks white-background banner blindness immediately." },
      { step: "02", stage: "Signal Formula Feel", mindset: "Viewer wonders if the serum feels heavy or greasy.", uxDecision: "Fine condensation droplets resting on cool frosted glass.", frictionRemoved: "Answers lightweight texture questions before reading copy." },
      { step: "03", stage: "Anchor Brand Recall", mindset: "Attention moves naturally from sparkle down to product identity.", uxDecision: "Crisp cream SÉVORA lettering held steady in high-contrast focus.", frictionRemoved: "Prevents pretty motion from hiding the brand name." },
      { step: "04", stage: "Extend Across Channels", mindset: "Marketing team deploys one shoot across web, social, and email.", uxDecision: "Master MP4 paired with 0s and 4s high-res frame extracts.", frictionRemoved: "Eliminates reshoot delays across campaign placements." },
    ],
    technology: {
      heading: "Agile AI commercial pipeline built for repeatable launches.",
      summary: "Combines directed visual prompting, camera motion pacing, and Cloudinary-optimized adaptive streaming for crisp, fast playback.",
      stack: ["AI Video Generation", "Macro Lighting Direction", "Adaptive MP4 Streaming", "Instant Poster Frames", "Color Consistency Pass", "Muted Autoplay Ready", "Multi-Crop Safe Zones", "Web Hero Compression"],
      standards: [
        { title: "Adaptive CDN delivery", detail: "Served through optimized MP4 streams with local WebP posters for instant first paint." },
        { title: "Reduced-motion respect", detail: "Hero playback pauses cleanly automatically when users prefer reduced motion." },
        { title: "Zero fabricated metrics", detail: "Presented as studio production craft with no invented view counts or ROAS claims." },
        { title: "Rapid creative swaps", detail: "Enables faster seasonal lighting or copy-variant testing than physical reshoots." },
      ],
    },
    transformationHeading: "Before and after: product launch visual craft.",
    transformation: [
      { dimension: "Texture storytelling", before: "Flat white packshots leaving hydration and finish uncommunicated.", after: "Dewy macro glass, water beads, and natural foliage depth." },
      { dimension: "Production turnaround", before: "Weeks coordinating liquid-table studios, talent, and reshoots.", after: "Agile AI-directed master film delivered with matching editorial stills." },
      { dimension: "Muted feed clarity", before: "Copy-dependent spots ignored on silent mobile scrolling.", after: "Pure sensory contrast and gold glint earning attention silently." },
      { dimension: "Asset reuse", before: "Single banner image disconnected from video ads.", after: "Cohesive MP4 master plus 0s and 4s key-frame derivatives." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Playable master commercial", detail: "Full looping skincare film embedded directly on this page with instant WebP poster." },
      { category: "Channel readiness", status: "Delivered", title: "Hero & frame-extract pack", detail: "Includes opening and mid-sequence stills ready for social and email adaptation." },
      { category: "Production efficiency", status: "Capability", title: "No physical liquid-table rig", detail: "Unlocks rapid lighting and angle exploration ahead of large media spend." },
      { category: "Conversion testing", status: "Target", title: "Macro film vs. static packshot", detail: "Structured to benchmark product-page engagement and add-to-bag performance." },
    ],
    closeLine1: "Need a skincare",
    closeLine2: "launch commercial",
    closeSub: "Pair macro sensory direction with fast AI production so every new SKU ships looking flagship-ready.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "apex-ev-coupe": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Electric Vehicles & Automotive",
    engagementType: "AI Video Production · Automotive Launch Spot",
    markets: "Launch Keynotes, Web Heroes & Paid Video",
    heroHeadline:
      "Flagship liquid-silver automotive lighting and matrix LED drama without a track-day camera crew.",
    heroVideo: { src: reels[1], poster: "/reel/1.webp" },
    desktopImage: "/reel/1.webp",
    desktopAlt: "Electric Motion Coupe commercial film showcasing liquid silver hood and LED headlight",
    mobileImage: "/reel/1.webp",
    mobileAlt: "Electric Motion Coupe mobile poster frame",
    metrics: [
      { figure: "16:9", label: "Widescreen master spot", note: "Cinema-grade framing engineered for dark hero surfaces.", kind: "Delivered" },
      { figure: "0", label: "Track permits required", note: "Eliminates camera-car rigging and outdoor weather delays.", kind: "Capability" },
      { figure: "High", label: "Specular contrast control", note: "Liquid silver curves carved cleanly against obsidian studio shadow.", kind: "Delivered" },
      { figure: "A/B", label: "Headlight vs. profile test", note: "Ready to benchmark reveal angles on launch-day traffic.", kind: "Target" },
    ],
    overview: {
      summary:
        "Electric Motion Coupe demonstrates how studio-lit automotive films can achieve showroom presence through AI-directed camera choreography. Tracing sculpted silver bodywork directly into an illuminated matrix LED signature communicates engineering precision and quiet electric speed in seconds.",
      mandate:
        "Deliver dramatic automotive launch footage engineered for obsidian web headers, investor teasers, and paid social reveals — with clean shadow control and fast iteration capability.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Automotive reveal & stills",
    },
    challengesHeading: "Why traditional automotive launch spots stall marketing velocity.",
    challenges: [
      { num: "01", title: "Prohibitive camera-car and location budgets", body: "Booking rigs, closed tracks, and lighting crews delays early concept validation and teaser drops." },
      { num: "02", title: "Inconsistent reflections diluting metallic paintwork", body: "Uncontrolled outdoor sunlight flattens hood contours and hides sculpted aerodynamic creases." },
      { num: "03", title: "Cluttered visuals burying brand signature lighting", body: "Fast busy cuts rush past the LED signature that distinguishes an electric vehicle instantly." },
      { num: "04", title: "Slow turnarounds when testing launch hooks", body: "Re-shooting an alternate vehicle reveal for paid media rarely fits tight launch calendars." },
    ],
    research: {
      heading: "What makes a vehicle reveal feel unmistakably flagship.",
      insights: [
        { title: "Restraint signals engineering confidence", body: "Letting dark negative space wrap a single sculpted fender reads far more premium than explosive effects." },
        { title: "LED light bars anchor instant recognition", body: "A crisp cold-white headlight trace guides viewers straight toward the brand emblem on muted screens." },
        { title: "Smooth gliding motion conveys silent torque", body: "Measured camera pushes mirror the quiet acceleration of modern electric drivetrains." },
      ],
      inflectionQuote:
        "Show one uninterrupted curve of light across sculpted metal and viewers immediately feel the vehicle’s engineering calibre.",
      inflectionAttribution: "Commercial direction note · Electric Motion Coupe",
    },
    strategyHeading: "Four lighting and pacing choices driving the spot.",
    strategy: [
      { num: "01", title: "Obsidian architectural void", body: "Strips away distracting streets so every glint reads cleanly across dark launch pages." },
      { num: "02", title: "Liquid-silver rim lighting", body: "Carves crisp highlights along the bonnet crease and wheel arch with zero harsh blowouts." },
      { num: "03", title: "Matrix LED focal reveal", body: "Builds tension straight onto the illuminated daytime signature and precision lens array." },
      { num: "04", title: "Hero-ready aspect framing", body: "Keeps wide horizontal symmetry balanced across 16:9 screens and keynote embeds." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/reel/1.webp", videoSrc: reels[1], alt: "Electric Motion Coupe looping commercial film", caption: "Full automotive reveal film tracking liquid-silver bodywork and matrix LED ignition.", businessReason: "Anchors high-ticket product launches with cinematic authority on both web headers and pitch decks." },
      { id: "open", label: "Opening Frame · 0s", src: poster(reels[1], 0, 1400), alt: "Electric Motion Coupe opening frame at zero seconds", caption: "Opening silhouette framing sculpted metallic surfaces inside deep studio contrast.", businessReason: "Prevents blank black frames on load while establishing immediate luxury tone." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(reels[1], 4, 1400), alt: "Electric Motion Coupe mid-sequence frame at four seconds", caption: "Mid-sequence close-up emphasizing LED optics, fender precision, and rim control.", businessReason: "Provides high-impact editorial stills for press releases, spec sheets, and paid cards." },
    ],
    designSystem: {
      heading: "Brushed metal and obsidian discipline for electric performance.",
      rationale: "Pure shadow focuses total attention on form, liquid silver reveals aerodynamic surfaces, and cool LED white communicates modern electric precision.",
      swatches: [
        { name: "Studio Obsidian", hex: "#080A0D", role: "Controlled dark backdrop" },
        { name: "Liquid Silver", hex: "#9BA3AA", role: "Sculpted aluminium finish" },
        { name: "Matrix White", hex: "#EBF4FF", role: "LED signature luminance" },
        { name: "Shadow Steel", hex: "#2A3238", role: "Midtone contour falloff" },
      ],
      typeSpecimen: { family: "Tight Architectural Sans", sample: "Quiet torque. Unmistakable form.", meta: "Designed to let pure silhouette and light bars carry the commercial on mute." },
      principles: [
        { icon: "zap", text: "Light reveals electric precision" },
        { icon: "eye", text: "Zero background distraction" },
        { icon: "layers", text: "Ready for hero & keynote loops" },
      ],
    },
    journeyHeading: "From dark silhouette to memorable brand reveal.",
    journey: [
      { step: "01", stage: "Set Stage Tone", mindset: "Viewer hits the hero looking for instant flagship authority.", uxDecision: "Deep obsidian framing eliminating visual noise.", frictionRemoved: "Instant elevation above stock road footage." },
      { step: "02", stage: "Trace Bodywork", mindset: "Eye searches for build quality and material finish.", uxDecision: "Controlled silver highlights running down bonnet creases.", frictionRemoved: "Communicates metallic realism without physical studio glare." },
      { step: "03", stage: "Ignite Signature", mindset: "Brand needs a lasting visual hook.", uxDecision: "Sharp illuminated LED matrix guiding gaze to emblem.", frictionRemoved: "Secures product recall even with sound turned off." },
      { step: "04", stage: "Deploy & Test", mindset: "Launch team needs multi-channel momentum fast.", uxDecision: "Adaptive MP4 master paired with crisp extracted stills.", frictionRemoved: "Bypasses camera-car bottlenecks before media scale." },
    ],
    technology: {
      heading: "Studio-controlled AI film pipeline built for dark hero surfaces.",
      summary: "Engineered for clean banding-free dark gradients, smooth specular sweeps, and fast adaptive CDN streaming.",
      stack: ["AI Video Generation", "Low-Key Rim Lighting", "Specular Surface Control", "Adaptive MP4 Streaming", "Instant WebP Posters", "16:9 Cinema Master", "Muted Loop Ready", "Reduced-Motion Safe"],
      standards: [
        { title: "Banding-clean obsidian", detail: "Tuned contrast preserves smooth transitions across dark OLED and desktop monitors." },
        { title: "Instant poster paint", detail: "Local WebP hero frame guarantees zero black flash before playback begins." },
        { title: "Zero fabricated metrics", detail: "Showcased as creative production capability with no invented reservation lifts." },
        { title: "Fast angle iteration", detail: "Supports rapid reveal testing ahead of expensive location production." },
      ],
    },
    transformationHeading: "Before and after: automotive launch production.",
    transformation: [
      { dimension: "Production logistics", before: "Track permits, rigging trucks, and weather-dependent schedules.", after: "Studio-controlled AI film shipped without physical track delays." },
      { dimension: "Reflection control", before: "Outdoor sky clutter muddying metallic hood geometry.", after: "Precision obsidian rim lighting carving crisp silver lines." },
      { dimension: "Brand memorability", before: "Generic driving cuts looking identical to rival EV ads.", after: "Signature LED focus engineered for instant muted recall." },
      { dimension: "Testing agility", before: "Locked into one expensive edit once shooting wraps.", after: "Modular reveal frames ready for pre-launch angle testing." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Flagship EV launch film", detail: "Full looping master embedded directly inside this case study." },
      { category: "Deployment readiness", status: "Delivered", title: "Hero & still extracts", detail: "Provides 0s and 4s high-resolution frames for landing and press layouts." },
      { category: "Cost efficiency", status: "Capability", title: "Zero camera-car overhead", detail: "Demonstrates high-ticket lighting craft before location spend." },
      { category: "Acquisition testing", status: "Target", title: "Reveal angle comparison", detail: "Ready to test LED macro opening against full silhouette hero cuts." },
    ],
    closeLine1: "Launching a flagship",
    closeLine2: "hardware commercial",
    closeSub: "Create crisp studio reveal films for vehicles, devices, and high-ticket products without heavy location bottlenecks.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "auren-ai-spot": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "AI Automation & Business Software",
    engagementType: "AI Video Production · Product Commercial",
    markets: "B2B Websites, LinkedIn & Sales Demos",
    heroHeadline:
      "Making conversational AI booking tangible inside one calm, daylight smartphone moment.",
    heroVideo: { src: reels[2], poster: "/reel/2.webp" },
    desktopImage: "/reel/2.webp",
    desktopAlt: "Auren AI Assistant floating phone commercial showing consultation booking",
    mobileImage: "/reel/2.webp",
    mobileAlt: "Auren AI Assistant mobile poster frame",
    metrics: [
      { figure: "1", label: "Clear customer scenario", note: "Shows a real consultation booking instead of abstract AI jargon.", kind: "Delivered" },
      { figure: "16:9", label: "Daylight master loop", note: "Clean warm-white studio background built for crisp site embeds.", kind: "Delivered" },
      { figure: "Muted", label: "Self-explanatory pacing", note: "Readable chat exchange communicates product value with zero audio.", kind: "Capability" },
      { figure: "B2B", label: "Demo-booking benchmark", note: "Ready to test clarity-first spots against feature-list explainers.", kind: "Target" },
    ],
    overview: {
      summary:
        "Auren AI Assistant solves a common B2B software storytelling problem: glowing circuits and futuristic brain visuals leave buyers unsure what an AI tool actually does on Monday morning. By floating a clean titanium handset in warm studio daylight and showing a plain-English consultation request, the film makes business automation instantly relatable.",
      mandate:
        "Translate intelligent workflow automation into a calm, believable mobile conversation that CEOs, clinic managers, and service founders grasp in seconds.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Software demo film & stills",
    },
    challengesHeading: "Why most AI software commercials lose non-technical buyers.",
    challenges: [
      { num: "01", title: "Abstract visuals failing to show actual utility", body: "Neon meshes look impressive briefly but never explain how a real customer books or receives help." },
      { num: "02", title: "Overcrowded dashboard recordings losing readability", body: "Zoomed-out screen captures shrink text until viewers squint and skip past." },
      { num: "03", title: "Technical jargon alienating everyday business owners", body: "Leading with LLM terminology delays the moment a buyer sees saved admin hours." },
      { num: "04", title: "Cold dark tropes feeling unapproachable", body: "Service businesses selling warmth and trust need daylight visual framing." },
    ],
    research: {
      heading: "What convinces service leaders to try an AI assistant.",
      insights: [
        { title: "One relatable prompt beats twenty bullets", body: "Showing “I’d like to book a consultation.” immediately mirrors real inbox demand." },
        { title: "Daylight minimalism builds calm credibility", body: "Soft warm shadows and matte studio whites echo trusted consumer hardware launches." },
        { title: "Single-device focus protects mobile legibility", body: "Angled macro framing keeps message bubbles readable across social feeds and landing heroes." },
      ],
      inflectionQuote:
        "Do not show buyers a diagram of artificial intelligence — show them one real message handled smoothly while they focus on work.",
      inflectionAttribution: "Commercial direction note · Auren AI Assistant",
    },
    strategyHeading: "Four storytelling choices making AI feel effortless.",
    strategy: [
      { num: "01", title: "Plain-English booking hook", body: "Leads with an unmistakable everyday customer enquiry anyone in business recognises." },
      { num: "02", title: "Daylight studio warmth", body: "Pairs soft architectural wall shadows with titanium edges to avoid sci-fi clichés." },
      { num: "03", title: "Focused indigo hierarchy", body: "Keeps the top header and send trigger anchored cleanly inside crisp white chat space." },
      { num: "04", title: "Embed-ready hero pacing", body: "Loops calmly beside service copy on both homepage chapters and sales decks." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/reel/2.webp", videoSrc: reels[2], alt: "Auren AI Assistant looping commercial video", caption: "Master AI commercial showing daylight floating hardware and a natural consultation booking.", businessReason: "Helps non-technical buyers understand AI automation visually before requesting a discovery call." },
      { id: "open", label: "Opening Frame · 0s", src: poster(reels[2], 0, 1400), alt: "Auren AI Assistant opening frame at zero seconds", caption: "Clean daylight entry establishing device poise and calm brand tone.", businessReason: "Integrates smoothly into both white editorial bands and dark feature sections." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(reels[2], 4, 1400), alt: "Auren AI Assistant mid-sequence frame at four seconds", caption: "Mid-film frame spotlighting readable message bubbles and soft shadow balance.", businessReason: "Doubles as a ready-to-use sales-deck visual and blog illustration." },
    ],
    designSystem: {
      heading: "Warm daylight minimalism paired with calm indigo trust.",
      rationale: "Soft alabaster surfaces eliminate intimidating tech tropes, titanium framing grounds digital intelligence physically, and deep indigo anchors the assistant header.",
      swatches: [
        { name: "Studio Alabaster", hex: "#E6E4DF", role: "Warm daylight backdrop" },
        { name: "Auren Indigo", hex: "#2E3580", role: "Assistant header & send" },
        { name: "Natural Titanium", hex: "#9E9D96", role: "Handset hardware frame" },
        { name: "Crisp White", hex: "#FFFFFF", role: "Chat surface legibility" },
      ],
      typeSpecimen: { family: "Clean Product Sans", sample: "“I’d like to book a consultation.”", meta: "Sized for effortless silent reading inside both desktop heroes and mobile feeds." },
      principles: [
        { icon: "compass", text: "One real task beats jargon" },
        { icon: "sun", text: "Daylight calm over sci-fi glow" },
        { icon: "zap", text: "Readable on muted autoplay" },
      ],
    },
    journeyHeading: "From customer message to instant understanding.",
    journey: [
      { step: "01", stage: "Recognise the Scenario", mindset: "Business owner checks whether this solves real inbox volume.", uxDecision: "Floating phone framing a familiar consultation enquiry.", frictionRemoved: "Eliminates guessing what the tool actually handles." },
      { step: "02", stage: "Trust the Tone", mindset: "Buyer worries automated replies feel robotic.", uxDecision: "Warm daylight setting and calm, uncluttered message cadence.", frictionRemoved: "Replaces cold tech clichés with approachable clarity." },
      { step: "03", stage: "Follow the Motion", mindset: "Eye tracks the natural progression of a handled request.", uxDecision: "Focused single-device tilt with subtle shadow parallax.", frictionRemoved: "Keeps attention centred without overwhelming zooms." },
      { step: "04", stage: "Convert to Demo", mindset: "Founder sees the fit for their own enquiries.", uxDecision: "Embeds cleanly beside AI consulting and automation CTAs.", frictionRemoved: "Primes warmer, better-informed project conversations." },
    ],
    technology: {
      heading: "Optimized daylight video pipeline for B2B conversion pages.",
      summary: "Built to loop effortlessly on light and dark chapters with instant poster fallbacks and crisp screen-text legibility.",
      stack: ["AI Video Generation", "Daylight Studio Lighting", "Readable Screen Framing", "Adaptive MP4 Streaming", "Instant Poster Frames", "Seamless Loop Pacing", "Reduced-Motion Safe", "Sales Deck Ready"],
      standards: [
        { title: "Fast hero load", detail: "Local WebP poster renders immediately while adaptive video prepares playback." },
        { title: "Accessible controls", detail: "Explicit play/pause toggle supports focused reading and reduced-motion preferences." },
        { title: "Zero fabricated metrics", detail: "Presented as studio production work without invented lead-lift claims." },
        { title: "Cross-page reuse", detail: "Reused cleanly across homepage chapters, service hubs, and case studies." },
      ],
    },
    transformationHeading: "Before and after: explaining AI software.",
    transformation: [
      { dimension: "Buyer comprehension", before: "Abstract glowing graphics obscuring real business value.", after: "One crisp booking message anyone understands in two seconds." },
      { dimension: "Brand warmth", before: "Intimidating dark cyber visuals alienating service businesses.", after: "Approachable warm-daylight titanium presentation." },
      { dimension: "Silent readability", before: "Tiny full-desktop captures unreadable on mobile feeds.", after: "Single macro handset preserving clear message text." },
      { dimension: "Sales readiness", before: "Long verbal explanations required before demos.", after: "Instant looping proof embedded right beside enquiry CTAs." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Live AI assistant film", detail: "Playable daylight commercial embedded directly in the hero and viewer." },
      { category: "Brand clarity", status: "Delivered", title: "Reusable B2B visual anchor", detail: "Supports service pages, pitch decks, and insight features cleanly." },
      { category: "Production agility", status: "Capability", title: "Rapid scenario swapping", detail: "Adapts effortlessly to booking, support, or lead-triage scripts." },
      { category: "Conversion testing", status: "Target", title: "Booking film vs. static UI", detail: "Structured to benchmark demo-request quality on AI service pages." },
    ],
    closeLine1: "Explaining an AI",
    closeLine2: "product clearly",
    closeSub: "Turn complex automation workflows into crisp, believable commercials business buyers grasp on first watch.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "novera-card": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Fintech & Mobile Banking",
    engagementType: "AI Video Production · Fintech Product Film",
    markets: "App Launch, Paid Video & Web Heroes",
    heroHeadline:
      "Elevating digital-only banking screens into tactile brushed-metal prestige.",
    heroVideo: { src: reels[3], poster: "/reel/3.webp" },
    desktopImage: "/reel/3.webp",
    desktopAlt: "Novera Mobile Finance commercial featuring metallic card and dark banking screen",
    mobileImage: "/reel/3.webp",
    mobileAlt: "Novera Mobile Finance mobile poster frame",
    metrics: [
      { figure: "16:9", label: "Studio product film", note: "Sharp brushed-metal reflections framed for flagship launch moments.", kind: "Delivered" },
      { figure: "High", label: "Tactile trust contrast", note: "Deep navy card art and emerald inflows stand out against daylight warmth.", kind: "Delivered" },
      { figure: "0", label: "Physical card prototypes", note: "Showcases embossed metallic hardware ahead of manufacturing runs.", kind: "Capability" },
      { figure: "A/B", label: "Card vs. balance opening", note: "Ready to test prestige hooks against speed-of-transfer messaging.", kind: "Target" },
    ],
    overview: {
      summary:
        "Novera Mobile Finance demonstrates how AI-directed hardware cinematography solves fintech’s sameness problem. Standard screen recordings make ambitious banking products feel interchangeable; staging a brushed-navy metallic card inside a titanium phone in crisp daylight delivers instant permanence and trust.",
      mandate:
        "Produce a flagship fintech launch film combining tangible card craftsmanship, readable balance hierarchy, and smooth studio camera glides suitable for paid acquisition and investor showcases.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Fintech launch film & stills",
    },
    challengesHeading: "Why ordinary fintech app ads blend into background noise.",
    challenges: [
      { num: "01", title: "Flat screen recordings lacking physical prestige", body: "Raw phone captures rarely convey the security and permanence expected from a serious wealth app." },
      { num: "02", title: "Cluttered feature tours losing viewers early", body: "Trying to list cards, transfers, analytics, and rewards in five seconds overwhelms mobile feeds." },
      { num: "03", title: "Waiting on embossed card stock before marketing", body: "Physical metallic card photography delays teaser campaigns during launch sprints." },
      { num: "04", title: "Harsh neon styling eroding financial credibility", body: "Over-saturated fintech gimmicks feel less trustworthy to high-balance customers." },
    ],
    research: {
      heading: "Visual cues that communicate financial permanence fast.",
      insights: [
        { title: "Metallic surface sheen implies institutional weight", body: "Brushed dark-navy card reflections echo private banking hardware even inside a digital-first app." },
        { title: "Daylight warmth balances dark in-app clarity", body: "Placing an obsidian screen over soft warm studio beige avoids gloomy visual fatigue." },
        { title: "Oversized balance numerals anchor immediate focus", body: "Crisp white headline figures establish instant clarity inside angled macro motion." },
      ],
      inflectionQuote:
        "Make a digital wallet feel as solid and considered as a precision-milled metal card held in your hand.",
      inflectionAttribution: "Commercial direction note · Novera Mobile Finance",
    },
    strategyHeading: "Four visual choices powering the fintech film.",
    strategy: [
      { num: "01", title: "Hero brushed-metal card", body: "Centers the embossed Novera emblem and chip geometry inside realistic diagonal light falloff." },
      { num: "02", title: "Titanium hardware framing", body: "Grounds dark digital banking interfaces inside crisp, tangible edge highlights." },
      { num: "03", title: "Restrained emerald accent", body: "Reserves bright green exclusively for positive incoming transaction amounts." },
      { num: "04", title: "Multi-channel launch pack", body: "Delivers smooth looping MP4 video alongside crisp opening and mid-sequence stills." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/reel/3.webp", videoSrc: reels[3], alt: "Novera Mobile Finance looping commercial film", caption: "Master fintech launch film showcasing metallic card sheen and dark wealth interface.", businessReason: "Elevates perceived institutional credibility on launch pages and investor demos." },
      { id: "open", label: "Opening Frame · 0s", src: poster(reels[3], 0, 1400), alt: "Novera Mobile Finance opening frame at zero seconds", caption: "Opening composition locking titanium edges and warm studio shadow depth.", businessReason: "Creates immediate thumb-stop contrast inside crowded social acquisition feeds." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(reels[3], 4, 1400), alt: "Novera Mobile Finance mid-sequence frame at four seconds", caption: "Mid-film macro highlighting brushed card grain and readable white numerals.", businessReason: "Supplies polished still visuals for app-store banners and launch announcements." },
    ],
    designSystem: {
      heading: "Private-banking poise inside warm modern daylight.",
      rationale: "Deep brushed navy builds trust, soft stone studio light keeps the frame inviting, crisp white delivers immediate legibility, and emerald highlights positive inflows cleanly.",
      swatches: [
        { name: "Brushed Navy", hex: "#142235", role: "Card & wealth surface" },
        { name: "Studio Stone", hex: "#DCD9D1", role: "Warm daylight canvas" },
        { name: "Titanium Edge", hex: "#8B8E8F", role: "Hardware realism" },
        { name: "Inflow Emerald", hex: "#2FB37D", role: "Positive transactions" },
      ],
      typeSpecimen: { family: "Crisp Numeric Sans", sample: "Novera. Built for clarity.", meta: "High-contrast numerals engineered to stay sharp under subtle angled motion." },
      principles: [
        { icon: "creditCard", text: "Tactile metal builds instant trust" },
        { icon: "shieldCheck", text: "Calm restraint over neon hype" },
        { icon: "eye", text: "Readable balance in one glance" },
      ],
    },
    journeyHeading: "From curious glance to high-trust app install.",
    journey: [
      { step: "01", stage: "Capture Prestige", mindset: "Viewer judges fintech trustworthiness in under one second.", uxDecision: "Macro titanium bezel enclosing deep navy card art.", frictionRemoved: "Separates Novera immediately from cheap screen recordings." },
      { step: "02", stage: "Confirm Product Focus", mindset: "Audience checks if the app handles real balances cleanly.", uxDecision: "Bold white balance readout paired with emerald inflow cues.", frictionRemoved: "Communicates wealth management simplicity instantly." },
      { step: "03", stage: "Hold Motion Poise", mindset: "Smooth glide conveys reliability and craft.", uxDecision: "Measured diagonal sweep keeping reflections calm and believable.", frictionRemoved: "Avoids frantic zooms that undermine serious finance." },
      { step: "04", stage: "Bridge to Campaign", mindset: "Growth team needs matching ad and landing assets.", uxDecision: "Looping MP4 master paired with 0s and 4s stills.", frictionRemoved: "Aligns paid video expectations directly with landing pages." },
    ],
    technology: {
      heading: "Tactile AI cinematography built for fintech launches.",
      summary: "Delivered via adaptive MP4 streaming with local WebP posters so high-detail metallic lighting loads fast on mobile networks.",
      stack: ["AI Video Generation", "Metallic Reflection Pass", "Titanium Hardware Framing", "Adaptive MP4 Streaming", "Instant WebP Posters", "16:9 Master Cut", "Muted Autoplay Ready", "Reduced-Motion Safe"],
      standards: [
        { title: "Fast initial render", detail: "Lightweight WebP poster displays instantaneously ahead of video stream startup." },
        { title: "Accessible playback", detail: "Explicit pause/play toggle respects viewer control and motion preferences." },
        { title: "Zero fabricated metrics", detail: "Showcased as commercial craft without invented deposit or install counts." },
        { title: "Pre-launch flexibility", detail: "Supports marketing teasers ahead of physical metallic card delivery." },
      ],
    },
    transformationHeading: "Before and after: fintech product video.",
    transformation: [
      { dimension: "Brand stature", before: "Generic screen capture failing to convey institutional credibility.", after: "Tactile brushed-navy metal card inside sunlit titanium hardware." },
      { dimension: "Launch timing", before: "Waiting on physical card manufacturing before shooting promos.", after: "Flagship launch visuals ready directly from studio direction." },
      { dimension: "Visual balance", before: "Harsh neon dark screens causing visual fatigue.", after: "Deep navy screen softened harmoniously by warm studio stone." },
      { dimension: "Asset consistency", before: "Disconnected static ads and video clips.", after: "Cohesive MP4 master paired with matching still frames." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Metallic fintech hero film", detail: "Playable master spot embedded directly in the hero and viewer." },
      { category: "Channel pack", status: "Delivered", title: "Web & ad frame derivatives", detail: "Provides crisp 0s and 4s extracted frames for cross-channel consistency." },
      { category: "Pre-launch speed", status: "Capability", title: "No physical prototype wait", detail: "Accelerates teaser campaigns during tight product launch windows." },
      { category: "Conversion testing", status: "Target", title: "Prestige vs. utility hook test", detail: "Structured to compare card-led openings against transfer-speed copy." },
    ],
    closeLine1: "Launching a fintech",
    closeLine2: "hero commercial",
    closeSub: "Give digital banking, payments, and cards the tactile studio presence that earns trust from the first frame.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "velora-energy": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Renewable Energy & Climate Infrastructure",
    engagementType: "AI Video Production · Platform Launch Film",
    markets: "Corporate Websites, Investors & LinkedIn",
    heroHeadline:
      "Uniting utility-scale solar geometry and crisp editorial web design inside one sunlit launch reveal.",
    heroVideo: { src: reels[4], poster: "/reel/4.webp" },
    desktopImage: "/reel/4.webp",
    desktopAlt: "Velora Energy commercial film with floating browser and aerial solar farm",
    mobileImage: "/reel/4.webp",
    mobileAlt: "Velora Energy mobile poster frame",
    metrics: [
      { figure: "16:9", label: "Platform launch master", note: "Floating browser reveal pairing digital clarity with real solar scale.", kind: "Delivered" },
      { figure: "Warm", label: "Editorial serif poise", note: "Breaks away from cold corporate blue engineering stereotypes.", kind: "Delivered" },
      { figure: "0", label: "Drone crew delays", note: "Delivers golden-hour aerial energy context without site travel.", kind: "Capability" },
      { figure: "B2B", label: "Investor & client pitch fit", note: "Built to test engagement across corporate launch pages.", kind: "Target" },
    ],
    overview: {
      summary:
        "Velora Energy illustrates how an energy or infrastructure brand bridges digital product modernity with tangible physical scale. Presenting a clean floating browser window filled with golden-hour solar-farm rows and confident serif typography communicates ambition immediately to enterprise buyers and investors.",
      mandate:
        "Craft an editorial launch film positioning renewable energy with architectural calm — pairing readable web presentation with breathtaking aerial infrastructure depth.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Web platform reveal & stills",
    },
    challengesHeading: "Why energy websites struggle to stand out visually.",
    challenges: [
      { num: "01", title: "Repetitive blue-and-stock engineering clichés", body: "Generic turbine photos blur clean-tech competitors together instantly." },
      { num: "02", title: "Flat website screenshots missing spatial ambition", body: "Pasting a static PNG into a pitch deck underwhelms enterprise partners." },
      { num: "03", title: "Slow drone-shoot logistics across remote sites", body: "Coordinating travel, sun windows, and safety permits stalls campaign timelines." },
      { num: "04", title: "Weak link between brand story and physical assets", body: "Digital platforms often feel disconnected from the real infrastructure behind them." },
    ],
    research: {
      heading: "Pairing climate optimism with boardroom credibility.",
      insights: [
        { title: "Editorial ivory feels unmistakably modern", body: "Warm off-white framing paired with deep forest serif type projects permanence and taste." },
        { title: "Golden-hour solar arrays signal real scale", body: "Leading perspective lines across photovoltaic rows convey execution capacity without words." },
        { title: "Lime action cues guide attention cleanly", body: "Restrained bright-lime triggers provide instant digital clarity without hurting warmth." },
      ],
      inflectionQuote:
        "Show the modern digital front door and the sunlit megawatts behind it in one calm, unforgettable frame.",
      inflectionAttribution: "Commercial direction note · Velora Energy",
    },
    strategyHeading: "Four visual choices anchoring the Velora film.",
    strategy: [
      { num: "01", title: "Floating browser showcase", body: "Frames the website smoothly inside sunlit architectural space for instant polish." },
      { num: "02", title: "Forest serif headline lock", body: "Anchors “Powering what comes next.” cleanly above golden-hour solar rows." },
      { num: "03", title: "Subtle lime accent triggers", body: "Adds crisp contemporary energy cues without overpowering editorial warmth." },
      { num: "04", title: "Adaptive web-ready delivery", body: "Ships as an optimized MP4 loop alongside matching high-resolution poster stills." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/reel/4.webp", videoSrc: reels[4], alt: "Velora Energy looping commercial film", caption: "Master launch film uniting floating web platform presentation and golden-hour solar arrays.", businessReason: "Transforms corporate site launches and investor updates into high-poise visual storytelling." },
      { id: "open", label: "Opening Frame · 0s", src: poster(reels[4], 0, 1400), alt: "Velora Energy opening frame at zero seconds", caption: "Opening frame locking clean editorial headline contrast and warm studio depth.", businessReason: "Serves seamlessly as a social teaser thumbnail and press hero image." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(reels[4], 4, 1400), alt: "Velora Energy mid-sequence frame at four seconds", caption: "Mid-film view showcasing sunlight across symmetrical solar infrastructure rows.", businessReason: "Extends cleanly into LinkedIn announcements and corporate overview decks." },
    ],
    designSystem: {
      heading: "Warm ivory editorial framing grounded by solar forest green.",
      rationale: "Soft warm paper distinguishes Velora from harsh blue tech tropes, deep forest serif anchors institutional permanence, and bright lime highlights decisive action.",
      swatches: [
        { name: "Solar Forest", hex: "#213C2E", role: "Editorial serif & trust" },
        { name: "Warm Ivory", hex: "#F7F5EE", role: "Browser & daylight canvas" },
        { name: "Energy Lime", hex: "#C8E64C", role: "Action accents" },
        { name: "Dusk Horizon", hex: "#495B61", role: "Solar array depth" },
      ],
      typeSpecimen: { family: "Classic Editorial Serif", sample: "Powering what comes next.", meta: "High-contrast serif poise echoing flagship institutional sustainability reports." },
      principles: [
        { icon: "sun", text: "Warm scale over cold clichés" },
        { icon: "globe", text: "Digital polish meets real assets" },
        { icon: "eye", text: "Readable headline at a glance" },
      ],
    },
    journeyHeading: "From corporate announcement to immediate credibility.",
    journey: [
      { step: "01", stage: "Break Category Sameness", mindset: "Investor expects another generic blue energy slide.", uxDecision: "Warm ivory floating browser with confident serif headline.", frictionRemoved: "Instant visual distinction on first impression." },
      { step: "02", stage: "Anchor Physical Scale", mindset: "Buyer checks whether the brand backs vision with real scale.", uxDecision: "Golden-hour aerial solar rows receding to the horizon.", frictionRemoved: "Establishes tangible infrastructure credibility silently." },
      { step: "03", stage: "Highlight Modernity", mindset: "Audience connects renewable scale with digital ease.", uxDecision: "Crisp browser chrome and disciplined lime CTA cues.", frictionRemoved: "Signals an agile, contemporary operating partner." },
      { step: "04", stage: "Repurpose Across Launch", mindset: "Marketing team deploys seamlessly across channels.", uxDecision: "Playable MP4 loop paired with extracted still frames.", frictionRemoved: "Supplies investor decks, LinkedIn, and site heroes at once." },
    ],
    technology: {
      heading: "High-clarity AI video pipeline for platform launch films.",
      summary: "Optimized to keep crisp browser typography sharp while streaming smoothly across desktop and mobile connections.",
      stack: ["AI Video Generation", "Editorial Browser Staging", "Golden-Hour Lighting", "Adaptive MP4 Streaming", "Instant WebP Posters", "16:9 Master Cut", "Reduced-Motion Safe", "Investor Deck Ready"],
      standards: [
        { title: "Fast hero paint", detail: "Local WebP poster guarantees immediate visual presence before streaming." },
        { title: "Accessible control", detail: "Play/pause toggle gives viewers effortless control over hero motion." },
        { title: "Zero fabricated metrics", detail: "Presented as studio production craft with no invented pipeline numbers." },
        { title: "Travel-free agility", detail: "Delivers site-scale atmosphere without coordinating remote drone shoots." },
      ],
    },
    transformationHeading: "Before and after: energy platform launches.",
    transformation: [
      { dimension: "Launch presentation", before: "Flat browser screenshots failing to command executive attention.", after: "Sunlit floating browser reveal backed by dramatic solar geometry." },
      { dimension: "Visual identity", before: "Generic corporate blue indistinguishable from rivals.", after: "Distinct warm ivory, forest serif, and refined lime accents." },
      { dimension: "Site logistics", before: "Costly remote drone permits and weather delays.", after: "Agile studio-directed commercial ready on launch schedule." },
      { dimension: "Deck versatility", before: "Static slides losing momentum during stakeholder reviews.", after: "Looping master video paired with crisp editorial frame stills." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Platform reveal commercial", detail: "Full looping master embedded live inside this case study." },
      { category: "Launch pack", status: "Delivered", title: "Hero & press stills", detail: "Includes 0s and 4s frame extracts ready for web and investor decks." },
      { category: "Speed to market", status: "Capability", title: "No drone-shoot delays", detail: "Enables flagship climate-tech announcements ahead of site filming." },
      { category: "Engagement target", status: "Target", title: "Video vs. static screenshot", detail: "Ready to benchmark visitor dwell time across enterprise launch pages." },
    ],
    closeLine1: "Launching an energy",
    closeLine2: "platform commercial",
    closeSub: "Showcase both digital product polish and real infrastructure scale inside one cohesive launch film.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "couture-silk": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Luxury Fashion & Editorial Apparel",
    engagementType: "AI Video Production · Editorial Fashion Film",
    markets: "Hero Banners, Paid Social & Seasonal Drops",
    heroHeadline:
      "Slow-motion burnt-sienna silk and warm architectural light engineered to stop crowded fashion feeds.",
    heroVideo: { src: reels[5], poster: "/reel/5.webp" },
    desktopImage: "/reel/5.webp",
    desktopAlt: "Couture Motion Film portrait framed by flowing terracotta silk and sandstone arches",
    mobileImage: "/reel/5.webp",
    mobileAlt: "Couture Motion Film mobile poster frame",
    metrics: [
      { figure: "16:9", label: "Editorial master loop", note: "Serves as flagship hero video across Creative & Production pages.", kind: "Delivered" },
      { figure: "0", label: "On-screen clutter", note: "Pure fabric velocity, gaze, and warm light carry every second.", kind: "Delivered" },
      { figure: "Fast", label: "Seasonal drop agility", note: "Explores colourways and textures without full international location crews.", kind: "Capability" },
      { figure: "A/B", label: "Motion vs. lookbook test", note: "Ready to benchmark scroll-stop against static studio portraits.", kind: "Target" },
    ],
    overview: {
      summary:
        "Couture Motion Film is Nobizara’s signature Creative & Production showcase — combining sunlit sandstone arches, natural editorial portraiture, and slow-motion sheer terracotta silk sweeping across frame. Designed to earn instant emotional pause with zero distracting text overlays, it proves how AI-directed film achieves luxury fashion poise.",
      mandate:
        "Deliver timeless, tactile apparel motion celebrating skin tone, fabric translucency, and warm architectural shadow suitable for flagship web heroes and seasonal paid launches.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Couture hero film & stills",
    },
    challengesHeading: "Why ordinary fashion ads blur together on social feeds.",
    challenges: [
      { num: "01", title: "Static lookbooks failing to convey fabric drape", body: "Flat poses leave shoppers unable to feel sheer weight, flow, or sunlight translucency." },
      { num: "02", title: "Loud discount banners cheapening luxury poise", body: "Overlaying flashing text erodes the calm editorial confidence discerning buyers expect." },
      { num: "03", title: "High cost of international architectural shoots", body: "Flying full crews, stylists, and lighting trucks limits rapid seasonal colourway testing." },
      { num: "04", title: "Short attention windows on silent mobile scrolls", body: "Ads need kinetic silhouette movement right from frame zero to stop the thumb." },
    ],
    research: {
      heading: "Craft cues that turn fashion motion into instant desire.",
      insights: [
        { title: "Translucent fabric reveals craft physically", body: "Warm light passing through billowing terracotta silk makes garment quality unmistakable." },
        { title: "Direct eye contact anchors emotional presence", body: "Holding calm subject poise behind sweeping motion creates intimate campaign authority." },
        { title: "Earth-toned sandstone unifies skin and garment", body: "Harmonious warm neutrals flatter natural tone without artificial colour grading." },
      ],
      inflectionQuote:
        "When silk moves slowly through warm sunlight behind a steady gaze, you do not need a single caption to earn the pause.",
      inflectionAttribution: "Commercial direction note · Couture Motion Film",
    },
    strategyHeading: "Four editorial decisions powering the couture film.",
    strategy: [
      { num: "01", title: "Sandstone architectural frame", body: "Establishes timeless sunlit depth with soft background arches keeping focus forward." },
      { num: "02", title: "Kinetic sheer silk sweep", body: "Uses flowing burnt-sienna drape across the foreground to inject immediate motion." },
      { num: "03", title: "Natural portrait lighting", body: "Highlights warm skin sheen, fine jewellery glints, and calm poised expression." },
      { num: "04", title: "Zero-clutter master cut", body: "Delivers pure cinema adaptable across hero headers, Reels crops, and campaign stills." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/reel/5.webp", videoSrc: reels[5], alt: "Couture Motion Film looping commercial video", caption: "Signature editorial fashion film uniting sandstone light, poise, and flowing terracotta silk.", businessReason: "Demonstrates flagship luxury direction capable of anchoring brand homepages and seasonal launches." },
      { id: "open", label: "Opening Frame · 0s", src: poster(reels[5], 0, 1400), alt: "Couture Motion Film opening frame at zero seconds", caption: "Opening frame locking immediate portrait presence and sweeping silk silhouette.", businessReason: "Functions as an effortless high-fashion poster across web headers and paid placements." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(reels[5], 4, 1400), alt: "Couture Motion Film mid-sequence frame at four seconds", caption: "Mid-film frame showcasing translucent weave warmth and natural skin lighting.", businessReason: "Yields editorial campaign stills aligned seamlessly with video storytelling." },
    ],
    designSystem: {
      heading: "Sunlit terracotta warmth balanced by carved limestone calm.",
      rationale: "Burnt sienna commands movement across the frame, sandstone limestone grounds luxury heritage, espresso ink adds natural framing, and sunlit gold lends quiet ornament.",
      swatches: [
        { name: "Burnt Sienna", hex: "#9E4625", role: "Flowing silk statement" },
        { name: "Warm Sandstone", hex: "#C8B8A2", role: "Architectural backdrop" },
        { name: "Espresso Ink", hex: "#1F1713", role: "Natural contrast depth" },
        { name: "Sunlit Gold", hex: "#B98B4C", role: "Jewellery & skin warmth" },
      ],
      typeSpecimen: { family: "Refined Editorial Display", sample: "Movement carries the garment.", meta: "Kept intentionally off-screen so pure fabric flow commands the frame." },
      principles: [
        { icon: "sparkles", text: "Motion reveals fabric weight" },
        { icon: "sun", text: "Warm natural light harmony" },
        { icon: "eye", text: "Zero clutter over portraiture" },
      ],
    },
    journeyHeading: "From fast scroll to timeless editorial impression.",
    journey: [
      { step: "01", stage: "Stop With Motion", mindset: "Shopper glides past static catalogue frames.", uxDecision: "Sweeping translucent terracotta silk filling foreground depth.", frictionRemoved: "Immediate kinetic contrast on muted social feeds." },
      { step: "02", stage: "Hold Poised Gaze", mindset: "Viewer connects emotionally with brand confidence.", uxDecision: "Calm close portrait framed gently behind billowing drape.", frictionRemoved: "Elevates brand stature above hurried retail ads." },
      { step: "03", stage: "Feel Fabric Quality", mindset: "Buyer evaluates garment richness and tone.", uxDecision: "Warm sunlit translucency showing fine weave and sheen.", frictionRemoved: "Communicates luxury craft without heavy copy." },
      { step: "04", stage: "Scale Seasonally", mindset: "Team launches cohesive drops across web and social.", uxDecision: "Master MP4 loop paired with extracted editorial stills.", frictionRemoved: "Speeds campaign rollouts ahead of peak retail windows." },
    ],
    technology: {
      heading: "Cinematic AI fashion pipeline with true fabric physics.",
      summary: "Delivered as an adaptive MP4 hero loop with local WebP posters preserving rich skin tones and warm fabric gradients.",
      stack: ["AI Video Generation", "Fabric Motion Direction", "Natural Skin Grading", "Adaptive MP4 Streaming", "Instant WebP Posters", "16:9 Cinema Master", "Muted Loop Ready", "Reduced-Motion Safe"],
      standards: [
        { title: "Rich colour fidelity", detail: "Careful encoding preserves subtle terracotta translucency without harsh compression blocks." },
        { title: "Instant poster load", detail: "Local WebP hero frame renders sharply while adaptive video streams smoothly." },
        { title: "Zero fabricated metrics", detail: "Presented honestly as studio production craft with no invented sales lifts." },
        { title: "Reusable flagship reel", detail: "Anchors both Nobizara’s Creative & Production pillar and this dedicated study." },
      ],
    },
    transformationHeading: "Before and after: fashion launch storytelling.",
    transformation: [
      { dimension: "Garment storytelling", before: "Flat studio stills failing to show silk drape or texture.", after: "Slow-motion translucent terracotta silk catching warm sunlight." },
      { dimension: "Brand positioning", before: "Noisy discount banners diluting luxury appeal.", after: "Uncluttered editorial poise anchored by direct gaze and light." },
      { dimension: "Location logistics", before: "Expensive international travel for sandstone architecture.", after: "Consistent sunlit architectural atmosphere delivered on schedule." },
      { dimension: "Channel synergy", before: "Disconnected photography and video edits.", after: "Unified hero film paired with matched editorial frame stills." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Signature couture hero film", detail: "Live looping commercial embedded across both Creative pillar and study." },
      { category: "Editorial assets", status: "Delivered", title: "Matched campaign stills", detail: "Provides 0s and 4s frames for seasonal banners and lookbook teasers." },
      { category: "Production agility", status: "Capability", title: "Fast colourway exploration", detail: "Enables testing fresh fabric palettes before full production runs." },
      { category: "Media testing", status: "Target", title: "Motion vs. static portrait test", detail: "Ready to measure scroll-stop and site engagement across paid drops." },
    ],
    closeLine1: "Directing a luxury",
    closeLine2: "editorial film",
    closeSub: "Bring sunlit movement, tactile fabric craft, and calm brand poise to your next seasonal launch.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "studio-ai-trio": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Multi-Industry Digital & AI Studio",
    engagementType: "AI Video Production · Multi-Product Studio Reel",
    markets: "Service Hubs, Executive Decks & Social Intros",
    heroHeadline:
      "Three rotating flagship smartphones condensing AI, fintech, and luxury commerce into one obsidian reveal.",
    heroVideo: { src: reels[6], poster: "/reel/6.webp" },
    desktopImage: "/reel/6.webp",
    desktopAlt: "Studio AI Trio Reel featuring three rotating dark smartphones with electric blue AI core",
    mobileImage: "/reel/6.webp",
    mobileAlt: "Studio AI Trio Reel mobile poster frame",
    metrics: [
      { figure: "3", label: "Capabilities in one frame", note: "Banking, luminous AI intelligence, and luxury commerce rotating in sync.", kind: "Delivered" },
      { figure: "16:9", label: "Services hub hero reel", note: "Anchors Nobizara’s AI pillar and main /services capability showcase.", kind: "Delivered" },
      { figure: "0", label: "Slide-deck fatigue", note: "Communicates multi-discipline depth visually in seconds.", kind: "Capability" },
      { figure: "B2B", label: "Executive dwell target", note: "Built to test engagement across service landing pages.", kind: "Target" },
    ],
    overview: {
      summary:
        "Studio AI Trio Reel solves a persistent agency and enterprise communication problem: explaining how artificial intelligence, financial software, and digital commerce fit together without dragging executives through dense capability decks. Staging three rotating obsidian handsets around a glowing electric-blue AI core communicates cross-industry depth in one memorable sweep.",
      mandate:
        "Deliver a crisp, symmetrical looping capability reel capable of anchoring dark hero headers across services, AI solutions, and executive outreach.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Multi-product showcase reel",
    },
    challengesHeading: "Why multi-discipline capability decks lose busy executives.",
    challenges: [
      { num: "01", title: "Dense bullet lists hiding cross-industry breadth", body: "Prospects skim past text matrices describing AI, fintech, and commerce capabilities separately." },
      { num: "02", title: "Uneven visual quality across mixed client demos", body: "Collages of mismatched screenshots look fragmented instead of cohesive and flagship." },
      { num: "03", title: "Abstract AI visuals detached from real products", body: "Floating neural graphics mean little unless anchored alongside real business interfaces." },
      { num: "04", title: "Heavy motion reels slowing initial page loads", body: "Unoptimized embeds stall mobile visitors before capability proof even renders." },
    ],
    research: {
      heading: "Unifying diverse digital work inside one unmistakable stage.",
      insights: [
        { title: "Symmetrical trio staging signals mastery", body: "Three balanced devices allow instant comparison across AI, finance, and commerce without visual chaos." },
        { title: "Electric blue isolates the innovation anchor", body: "Centering luminous cobalt energy inside matte obsidian guides attention directly onto AI capability." },
        { title: "Side-by-side light and dark screens prove range", body: "Pairing dark banking beside crisp editorial retail proves fluency across contrasting brand worlds." },
      ],
      inflectionQuote:
        "Give executives one rotating studio frame that proves you ship intelligent AI alongside calm fintech and crisp commerce.",
      inflectionAttribution: "Commercial direction note · Studio AI Trio Reel",
    },
    strategyHeading: "Four choreography decisions unifying the trio.",
    strategy: [
      { num: "01", title: "Luminous central AI core", body: "Anchors the visual hierarchy with an electric-blue wave orb inside deep titanium hardware." },
      { num: "02", title: "Flanking industry contrast", body: "Balances dark financial analytics on the left against clean editorial retail on the right." },
      { num: "03", title: "Synchronized studio rotation", body: "Keeps reflections coherent across bezels so all three devices belong to one physical stage." },
      { num: "04", title: "Web-optimized loop delivery", body: "Streams smoothly across /services and AI pillar headers with instant poster painting." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/reel/6.webp", videoSrc: reels[6], alt: "Studio AI Trio Reel looping commercial video", caption: "Master rotating showcase uniting AI intelligence, dark fintech, and luxury commerce.", businessReason: "Summarizes multi-practice studio capability visually before prospects read a single paragraph." },
      { id: "open", label: "Opening Frame · 0s", src: poster(reels[6], 0, 1400), alt: "Studio AI Trio Reel opening frame at zero seconds", caption: "Opening composition locking symmetrical device staging and obsidian lighting.", businessReason: "Delivers immediate authority as the default poster across services and AI hubs." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(reels[6], 4, 1400), alt: "Studio AI Trio Reel mid-sequence frame at four seconds", caption: "Mid-rotation frame showing crisp light continuity across all three handset screens.", businessReason: "Supports sales proposals, case-study thumbnails, and social announcements." },
    ],
    designSystem: {
      heading: "Obsidian symmetry energized by electric AI blue.",
      rationale: "Deep obsidian isolates the rotating trio cleanly, electric blue commands the AI core, crisp editorial cream frames the retail screen, and brushed slate separates every bevel.",
      swatches: [
        { name: "Stage Obsidian", hex: "#0A0E14", role: "Infinite studio backdrop" },
        { name: "Electric AI Blue", hex: "#2E86FF", role: "Central intelligence core" },
        { name: "Editorial White", hex: "#F5F3EE", role: "Flanking retail contrast" },
        { name: "Bezel Slate", hex: "#2B323C", role: "Titanium hardware trim" },
      ],
      typeSpecimen: { family: "Clean Display Sans", sample: "One studio. Three flagship worlds.", meta: "High-contrast framing engineered to hold poise across dark service pages." },
      principles: [
        { icon: "cpu", text: "AI anchored in real products" },
        { icon: "layers", text: "Cohesive multi-industry range" },
        { icon: "zap", text: "Instant visual authority" },
      ],
    },
    journeyHeading: "From landing on /services to grasping studio breadth.",
    journey: [
      { step: "01", stage: "Capture Symmetry", mindset: "Prospect assesses studio calibre instantly.", uxDecision: "Balanced three-phone obsidian choreography.", frictionRemoved: "Instant separation from cluttered screenshot grids." },
      { step: "02", stage: "Spot AI Core", mindset: "Buyer checks for genuine modern AI capability.", uxDecision: "Luminous blue wave core framed front and centre.", frictionRemoved: "Signals innovation without overwhelming diagrams." },
      { step: "03", stage: "Confirm Cross-Sector Fit", mindset: "Executive wonders if you handle both finance and retail.", uxDecision: "Dark banking and editorial fashion flanking the centre.", frictionRemoved: "Answers multi-industry credibility in one glance." },
      { step: "04", stage: "Start Conversation", mindset: "Visitor feels confident exploring service pages or calling.", uxDecision: "Clean loop paired with explicit pause/play control.", frictionRemoved: "Supports uninterrupted exploration and brief intake." },
    ],
    technology: {
      heading: "Lightweight multi-device AI cinema ready for dark heroes.",
      summary: "Delivered as an adaptive looping MP4 backed by crisp WebP posters and clean reduced-motion pausing.",
      stack: ["AI Video Generation", "Multi-Device Choreography", "Synchronized Rim Lighting", "Adaptive MP4 Streaming", "Instant WebP Posters", "16:9 Cinema Master", "Muted Autoplay Ready", "Reduced-Motion Safe"],
      standards: [
        { title: "Fast hub rendering", detail: "Powers /services and AI pillar pages cleanly without heavy bundle bloat." },
        { title: "Accessible controls", detail: "Play/pause buttons respect viewer preference and reduced-motion settings." },
        { title: "Zero fabricated metrics", detail: "Presented as studio capability proof with zero invented client lifts." },
        { title: "Consistent hardware craft", detail: "Unified reflections tie three distinct product screens into one world." },
      ],
    },
    transformationHeading: "Before and after: studio capability showcases.",
    transformation: [
      { dimension: "Multi-practice clarity", before: "Dense service lists expecting visitors to imagine integration.", after: "Three flagship screens orbiting one AI core in seconds." },
      { dimension: "Visual cohesion", before: "Patchwork screenshots clashing in tone and quality.", after: "Unified obsidian studio lighting across all three disciplines." },
      { dimension: "Page engagement", before: "Static headers failing to communicate craft level.", after: "Smooth looping showcase with instant poster fallback." },
      { dimension: "Sales utility", before: "Separate PDF decks built for every vertical.", after: "One evergreen hero reel serving site, decks, and intros." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Live multi-product hero reel", detail: "Embedded across /services, AI pillar, and this dedicated case study." },
      { category: "Asset suite", status: "Delivered", title: "Cohesive frame extracts", detail: "Provides 0s and 4s stills matching the dark studio palette." },
      { category: "Brand stature", status: "Capability", title: "Cross-industry visual proof", detail: "Demonstrates AI, finance, and commerce craft simultaneously." },
      { category: "Engagement target", status: "Target", title: "Hub dwell-time benchmark", detail: "Structured to evaluate engagement on looping vs. static capability banners." },
    ],
    closeLine1: "Need a flagship",
    closeLine2: "capability reel",
    closeSub: "Unite multiple products or service lines inside one cohesive commercial showcase that speaks in seconds.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "connected-apps-film": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Connected Mobile Platforms & PropTech",
    engagementType: "AI Video Production · Connected Mobile Showcase",
    markets: "Closing Hero Bands, Product Launches & Decks",
    heroHeadline:
      "Uniting live analytics, luxury property discovery, and business scheduling inside one floating trio.",
    heroVideo: { src: closingFilms[0], poster: "/work/connected-apps-film.webp" },
    desktopImage: "/work/connected-apps-film.webp",
    desktopAlt: "Connected Apps Trio floating smartphones showing dashboard, real estate, and calendar",
    mobileImage: "/work/connected-apps-film.webp",
    mobileAlt: "Connected Apps Trio mobile poster frame",
    metrics: [
      { figure: "3", label: "Connected workflows shown", note: "Analytics dashboard, real-estate listings, and booking calendar.", kind: "Delivered" },
      { figure: "16:9", label: "Closing showcase film", note: "Powers closing visual bands across AI and Growth pillars.", kind: "Delivered" },
      { figure: "0", label: "Disjointed screen splices", note: "Single floating studio shot keeps perspective and orange accents aligned.", kind: "Capability" },
      { figure: "B2B", label: "Platform inquiry target", note: "Ready to test multi-module storytelling on launch pages.", kind: "Target" },
    ],
    overview: {
      summary:
        "Connected Apps Trio showcases how disparate operational tools — executive dashboards, high-value property browsing, and appointment scheduling — read as one seamless ecosystem when tied together with cohesive motion and consistent accent colour. Floating in calm obsidian space, the three phones highlight Nobizara’s signature warm orange cue across every layer.",
      mandate:
        "Deliver a crisp multi-app commercial demonstrating end-to-end digital connectivity across mobile products, real estate, and customer scheduling.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Multi-app ecosystem film & stills",
    },
    challengesHeading: "Why multi-module software ecosystems feel fragmented in pitches.",
    challenges: [
      { num: "01", title: "Buyers struggling to connect separate workflow apps", body: "Showing dashboards, listings, and calendars on separate slides breaks the unified product story." },
      { num: "02", title: "Static phone grids feeling flat and forgettable", body: "Three pasted mockups lack spatial hierarchy to guide where the eye starts first." },
      { num: "03", title: "Clashing UI accents weakening brand recall", body: "Unmatched button colours across screens make one platform look stitched from vendors." },
      { num: "04", title: "Slow production of custom multi-phone 3D renders", body: "Traditional keyframe animation adds weeks before launch teasers go live." },
    ],
    research: {
      heading: "Making ecosystem integration obvious in a single floating glance.",
      insights: [
        { title: "Elevated centre hero sets reading order", body: "Raising the central real-estate handset establishes immediate focal depth flanked by ops and calendar." },
        { title: "Shared orange accent unites diverse screens", body: "Repeating signal orange across charts, action buttons, and dates ties the entire ecosystem visually." },
        { title: "Deep obsidian framing keeps bright UIs sharp", body: "High-contrast dark negative space allows sunlit architectural imagery to glow cleanly." },
      ],
      inflectionQuote:
        "When analytics, discovery, and scheduling float inside one connected frame, buyers immediately see a complete platform — not isolated apps.",
      inflectionAttribution: "Commercial direction note · Connected Apps Trio",
    },
    strategyHeading: "Four choreography choices uniting the ecosystem.",
    strategy: [
      { num: "01", title: "Layered floating depth", body: "Staggers three tilted handsets cleanly to lead the eye from dashboard to property to booking." },
      { num: "02", title: "Unified signal-orange thread", body: "Repeats warm orange triggers across revenue curves, floating buttons, and active calendar dates." },
      { num: "03", title: "Balanced light & dark UI", body: "Contrasts dark analytics against crisp daylight property and scheduling screens." },
      { num: "04", title: "Reusable closing showcase", body: "Streams cleanly inside site closing bands, marketing pillars, and dedicated case studies." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/work/connected-apps-film.webp", videoSrc: closingFilms[0], alt: "Connected Apps Trio looping commercial film", caption: "Master floating-device commercial uniting executive analytics, real estate, and scheduling.", businessReason: "Makes multi-module platform ecosystems legible to founders and enterprise buyers in seconds." },
      { id: "open", label: "Opening Frame · 0s", src: poster(closingFilms[0], 0, 1400), alt: "Connected Apps Trio opening frame at zero seconds", caption: "Opening composition locking depth hierarchy across all three mobile modules.", businessReason: "Provides an instant high-impact thumbnail for web banners and campaign cards." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(closingFilms[0], 4, 1400), alt: "Connected Apps Trio mid-sequence frame at four seconds", caption: "Mid-film frame showcasing consistent signal-orange cues and balanced studio light.", businessReason: "Exports cleanly as a crisp visual anchor for investor and sales decks." },
    ],
    designSystem: {
      heading: "Obsidian poise tied together by crisp signal orange.",
      rationale: "Deep navy-black frames floating hardware effortlessly, crisp white displays property and calendar clarity, cool slate grounds analytics, and signal orange connects every key action.",
      swatches: [
        { name: "Obsidian Space", hex: "#0B1220", role: "Floating stage backdrop" },
        { name: "Signal Orange", hex: "#FF6B35", role: "Unified action thread" },
        { name: "Crisp Daylight", hex: "#F5F5F7", role: "Property & calendar UI" },
        { name: "Dashboard Slate", hex: "#1B2432", role: "Dark analytics canvas" },
      ],
      typeSpecimen: { family: "Modern Geometric Sans", sample: "One connected mobile ecosystem.", meta: "Designed to echo Nobizara’s signature obsidian-and-orange brand precision." },
      principles: [
        { icon: "layers", text: "Three workflows, one visual thread" },
        { icon: "eye", text: "Depth establishes reading order" },
        { icon: "zap", text: "Built for launch & closing bands" },
      ],
    },
    journeyHeading: "From exploring separate tools to seeing one platform.",
    journey: [
      { step: "01", stage: "Anchor Hero Module", mindset: "Buyer looks straight for the main customer experience.", uxDecision: "Elevated central real-estate discovery screen.", frictionRemoved: "Prevents visual tie between three competing phones." },
      { step: "02", stage: "Connect Operations", mindset: "Leader checks whether backend insights exist.", uxDecision: "Dark revenue and analytics dashboard flanking left.", frictionRemoved: "Proves operational visibility sits inside the same build." },
      { step: "03", stage: "Close Booking Loop", mindset: "Visitor wants to see scheduling integrated seamlessly.", uxDecision: "Crisp business appointment calendar flanking right.", frictionRemoved: "Demonstrates complete lead-to-booking continuity." },
      { step: "04", stage: "Reuse Everywhere", mindset: "Team deploys across growth and AI service pages.", uxDecision: "Adaptive MP4 loop paired with local WebP poster.", frictionRemoved: "Delivers cohesive brand energy across the entire site." },
    ],
    technology: {
      heading: "Multi-handset AI film pipeline built for smooth parallax.",
      summary: "Delivered via Cloudinary adaptive MP4 streaming with a crisp local WebP poster for instant initial rendering.",
      stack: ["AI Video Generation", "Multi-Handset Depth", "Unified Color Thread", "Adaptive MP4 Streaming", "Local WebP Poster", "16:9 Cinema Master", "Muted Autoplay Ready", "Reduced-Motion Safe"],
      standards: [
        { title: "Local poster guarantee", detail: "Local WebP thumbnail loads instantaneously across /work and hero bands." },
        { title: "Accessible control", detail: "Explicit play/pause toggle honours viewer control and motion preferences." },
        { title: "Zero fabricated metrics", detail: "Presented as studio production craft with no invented client conversion claims." },
        { title: "Fast turnaround", detail: "Replaces lengthy multi-phone 3D rigging with cohesive AI-directed cinema." },
      ],
    },
    transformationHeading: "Before and after: ecosystem product showcases.",
    transformation: [
      { dimension: "Integration clarity", before: "Separate slides disconnecting customer app, dashboard, and calendar.", after: "Three floating handsets communicating one unified platform instantly." },
      { dimension: "Visual cohesion", before: "Mismatched colours across individual module screenshots.", after: "Consistent signal-orange action thread tying all three screens." },
      { dimension: "Production speed", before: "Weeks building custom 3D phone animation rigs.", after: "Cohesive studio-grade loop delivered fast for site and decks." },
      { dimension: "Channel polish", before: "Flat static collage banners.", after: "Dynamic floating parallax backed by instant local poster stills." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Live connected-apps film", detail: "Embedded across AI & Growth closing bands and this dedicated study." },
      { category: "Poster suite", status: "Delivered", title: "Local WebP & frame stills", detail: "Includes local 1280px WebP poster plus 0s and 4s frame extracts." },
      { category: "Brand alignment", status: "Capability", title: "Signature palette continuity", detail: "Echoes obsidian navy and signal orange directly across client work." },
      { category: "Engagement target", status: "Target", title: "Closing-band inquiry lift", detail: "Structured to evaluate CTA clicks beside dynamic vs. static visuals." },
    ],
    closeLine1: "Showcasing a multi-app",
    closeLine2: "platform ecosystem",
    closeSub: "Bring dashboards, consumer apps, and booking tools together inside one unforgettable floating launch film.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "architectural-platform-film": {
    practice: "Creative & Production",
    serviceName: "AI video advertising",
    serviceSlug: "ai-video-ads",
    clientIndustry: "Architecture, Real Estate & Web Platforms",
    engagementType: "AI Video Production · Web Platform Reveal Film",
    markets: "Enterprise Launches, Closing Bands & Outreach",
    heroHeadline:
      "Sweeping dark-studio laptop cinematography elevating an architectural platform launch.",
    heroVideo: { src: closingFilms[1], poster: "/work/architectural-platform-film.webp" },
    desktopImage: "/work/architectural-platform-film.webp",
    desktopAlt: "Architectural Platform Spot showing dark studio laptop displaying modern residence site",
    mobileImage: "/work/architectural-platform-film.webp",
    mobileAlt: "Architectural Platform Spot mobile poster frame",
    metrics: [
      { figure: "16:9", label: "Platform reveal master", note: "Powers Nobizara’s Digital & Technology pillar hero showcase.", kind: "Delivered" },
      { figure: "High", label: "Screen-to-room luminance", note: "Bright architectural residence pops cleanly out of obsidian darkness.", kind: "Delivered" },
      { figure: "0", label: "Physical camera crane", note: "Achieves controlled hardware dolly sweeps without studio rental.", kind: "Capability" },
      { figure: "B2B", label: "Web-launch dwell target", note: "Ready to compare dynamic hardware reveals against static mockups.", kind: "Target" },
    ],
    overview: {
      summary:
        "Architectural Platform Spot transforms a conventional website launch announcement into quiet, tactile hardware cinema. Gliding gracefully across a dark brushed-aluminium laptop, the camera directs every eye onto the sunlit architectural residence glowing inside the screen — communicating both refined web craftsmanship and high-value real-estate stature.",
      mandate:
        "Deliver a restrained, flagship web-platform reveal film suited for digital engineering pillars, property launches, and executive client presentations.",
      scopeLabel: "Production format",
      scopeValue: "AI video commercial · Laptop platform reveal & stills",
    },
    challengesHeading: "Why static website launch mockups underwhelm enterprise buyers.",
    challenges: [
      { num: "01", title: "Flat browser frames failing to convey poise", body: "Dropping a PNG into a dark rectangle rarely matches the ambition of a six-figure platform build." },
      { num: "02", title: "Busy office props distracting from the interface", body: "Coffee cups, hands, and messy desks pull focus away from the actual product design." },
      { num: "03", title: "Costly macro hardware dolly shoots", body: "Filming glare-free glowing laptop screens in physical studios takes precision rigging and time." },
      { num: "04", title: "Weak contrast washing out architectural photography", body: "Overlit rooms flatten the warm daylight living inside modern property websites." },
    ],
    research: {
      heading: "Letting screen luminance carry the entire launch frame.",
      insights: [
        { title: "Pure darkness turns the screen into a projector", body: "Dropping ambient studio fill lets the sunlit architectural photograph glow with gallery presence." },
        { title: "Measured hardware glides signal senior craft", body: "A slow, confident camera arc around aluminium edges conveys engineering calm immediately." },
        { title: "Minimal chrome preserves brand authority", body: "Keeping navigation and residence geometry clean prevents visual overload at angled depth." },
      ],
      inflectionQuote:
        "Dim the entire room, frame one precision laptop, and let the sunlit architecture on screen do all the talking.",
      inflectionAttribution: "Commercial direction note · Architectural Platform Spot",
    },
    strategyHeading: "Four production choices elevating the reveal.",
    strategy: [
      { num: "01", title: "Minimal obsidian stage", body: "Strips away desks and props so attention stays locked on hardware and screen." },
      { num: "02", title: "Balanced screen luminance", body: "Exposes the glowing architectural residence clearly without blowing out crisp highlights." },
      { num: "03", title: "Smooth aluminium rim light", body: "Traces subtle contours across the matte laptop lid and keyboard deck." },
      { num: "04", title: "Pillar-ready master loop", body: "Serves cleanly as Digital & Technology’s flagship hero video and dedicated study." },
    ],
    solutionHeading: "Full film and frame breakdown.",
    galleryViews: [
      { id: "film", label: "Full Commercial Film", src: "/work/architectural-platform-film.webp", videoSrc: closingFilms[1], alt: "Architectural Platform Spot looping commercial film", caption: "Master dark-studio laptop film revealing a modern architectural real-estate website.", businessReason: "Elevates enterprise website launches and property showcases into unmistakable studio cinema." },
      { id: "open", label: "Opening Frame · 0s", src: poster(closingFilms[1], 0, 1400), alt: "Architectural Platform Spot opening frame at zero seconds", caption: "Opening composition locking aluminium poise against deep obsidian shadow.", businessReason: "Delivers clean, calm authority before playback begins on landing heroes." },
      { id: "mid", label: "Mid-Sequence Craft", src: poster(closingFilms[1], 4, 1400), alt: "Architectural Platform Spot mid-sequence frame at four seconds", caption: "Mid-film sweep showcasing luminous architectural depth and crisp hardware finish.", businessReason: "Exports cleanly as a press visual, investor cover, and portfolio banner." },
    ],
    designSystem: {
      heading: "Gallery darkness framing sunlit architectural clarity.",
      rationale: "Deep charcoal removes all studio distraction, brushed aluminium anchors physical precision, daylight concrete brings warmth inside the screen, and subtle pool slate softens contrast.",
      swatches: [
        { name: "Gallery Obsidian", hex: "#090C10", role: "Pure studio backdrop" },
        { name: "Brushed Aluminium", hex: "#4D5258", role: "Laptop hardware rim" },
        { name: "Daylight Concrete", hex: "#D9D6CE", role: "Residence architecture" },
        { name: "Pool Slate", hex: "#6B7C85", role: "Soft water reflection" },
      ],
      typeSpecimen: { family: "Clean Architectural Sans", sample: "Digital platforms built like architecture.", meta: "Calm negative space lets hardware craftsmanship and photography breathe." },
      principles: [
        { icon: "laptop", text: "Screen luminance leads the frame" },
        { icon: "eye", text: "Zero distracting studio props" },
        { icon: "shieldCheck", text: "Quiet confidence for enterprise" },
      ],
    },
    journeyHeading: "From dark silhouette to memorable platform reveal.",
    journey: [
      { step: "01", stage: "Silence the Frame", mindset: "Visitor expects noisy tech animations.", uxDecision: "Deep matte obsidian backdrop with crisp hardware silhouette.", frictionRemoved: "Instant premium calm above cluttered templates." },
      { step: "02", stage: "Illuminate the Work", mindset: "Eye searches immediately for the actual platform.", uxDecision: "Bright sunlit residence glowing directly off the display.", frictionRemoved: "Makes web craftsmanship impossible to miss." },
      { step: "03", stage: "Sweep With Restraint", mindset: "Measured motion reinforces senior engineering quality.", uxDecision: "Smooth slow-arc camera pass tracing metallic contours.", frictionRemoved: "Avoids frantic gimmicks that cheapen high-ticket builds." },
      { step: "04", stage: "Power Pillar & Pitch", mindset: "Team deploys seamlessly across web and decks.", uxDecision: "Adaptive MP4 master backed by local WebP poster.", frictionRemoved: "Unifies hero headers, proposals, and case studies." },
    ],
    technology: {
      heading: "High-contrast AI hardware cinematography for web launches.",
      summary: "Delivered as an adaptive Cloudinary MP4 paired with a local 1280px WebP poster for instant first paint and smooth playback.",
      stack: ["AI Video Generation", "Hardware Dolly Sweep", "Screen Luminance Balance", "Adaptive MP4 Streaming", "Local WebP Poster", "16:9 Cinema Master", "Muted Autoplay Ready", "Reduced-Motion Safe"],
      standards: [
        { title: "Local poster guarantee", detail: "1280px local WebP loads instantaneously inside /work and hero bands." },
        { title: "Accessible controls", detail: "Explicit pause/play toggle respects viewer control and motion settings." },
        { title: "Zero fabricated metrics", detail: "Showcased as commercial craft with no invented property sale lifts." },
        { title: "Rig-free turnaround", detail: "Achieves glare-free screen lighting without costly physical filming." },
      ],
    },
    transformationHeading: "Before and after: web platform launch reveals.",
    transformation: [
      { dimension: "Launch stature", before: "Flat browser PNG lacking physical context or drama.", after: "Obsidian-lit aluminium laptop glowing with architectural clarity." },
      { dimension: "Focus discipline", before: "Cluttered desk props pulling eyes off the product.", after: "Pure gallery darkness locking 100% attention on the screen." },
      { dimension: "Filming complexity", before: "Glare-fighting studio screen shoots and dolly rigs.", after: "Cohesive studio-directed reveal delivered cleanly on schedule." },
      { dimension: "Portfolio utility", before: "Static thumbnails failing to anchor dark hero bands.", after: "Looping master cinema reused across pillars and studies." },
    ],
    outcomesHeading: "Production deliverables and test targets.",
    outcomes: [
      { category: "Creative craft", status: "Delivered", title: "Flagship web-reveal film", detail: "Powers Digital & Technology pillar and plays live on this page." },
      { category: "Poster suite", status: "Delivered", title: "Local WebP & frame stills", detail: "Includes local 1280px WebP poster plus 0s and 4s frame extracts." },
      { category: "Production efficiency", status: "Capability", title: "Glare-free hardware cinema", detail: "Eliminates delicate physical screen-filming setups." },
      { category: "Conversion testing", status: "Target", title: "Dynamic vs. static hero test", detail: "Ready to measure scroll depth and inquiry starts on launch pages." },
    ],
    closeLine1: "Revealing a flagship",
    closeLine2: "digital platform",
    closeSub: "Turn your next website or real-estate platform launch into calm, gallery-grade hardware cinema.",
    ctaLabel: "Scope an AI video ad",
    exploreLabel: "Explore AI video advertising",
  },

  "ist-solar-video": (() => {
    const hUrl =
      "https://res.cloudinary.com/dhr1korvs/video/upload/v1797844974/Integrated_Solar_-_Cinematic_q7qzja.mp4";
    const vUrl =
      "https://res.cloudinary.com/dhr1korvs/video/upload/v1797844974/Integrated_Solar_-_Vertical_9x16_ti2lzt.mp4";
    return {
      practice: "Creative & Production",
      serviceName: "AI video advertising",
      serviceSlug: "ai-video-ads",
      clientIndustry: "Solar Energy & Technology Services",
      engagementType: "Creative Direction, Script, AI Production & Editing",
      markets: "Nigeria · Horizontal (16:9) & Vertical (9:16) Campaign",
      heroHeadline:
        "Turning everyday power-cut frustrations into a relatable solar story with “Go Solar. Spread the Cost.”",
      heroVideo: { src: hUrl, poster: "/work/ist-solar-video.webp" },
      desktopImage: "/work/ist-solar-video.webp",
      desktopAlt:
        "Integrated Solutions Technology AI solar video end card displaying Go solar. Spread the cost.",
      mobileImage: "/work/ist-solar-video.webp",
      mobileAlt: "Integrated Solutions Technology solar video mobile frame",
      metrics: [
        {
          figure: "2",
          label: "Campaign aspect formats",
          note: "Dedicated horizontal (16:9) cinematic and individually reframed vertical (9:16) mobile cuts.",
          kind: "Delivered",
        },
        {
          figure: "3",
          label: "Core production tools",
          note: "Google Flow for AI scene generation, ElevenLabs for voice-over, CapCut for final edit.",
          kind: "Delivered",
        },
        {
          figure: "4",
          label: "Service stages explained",
          note: "Energy assessment, equipment procurement, professional installation, and after-sales support.",
          kind: "Capability",
        },
        {
          figure: "CTA",
          label: "Website financing funnel",
          note: "Directs viewers to explore instalment options through “Go Solar. Spread the Cost.”",
          kind: "Target",
        },
      ],
      overview: {
        summary:
          "Integrated Solutions Technology Limited provides solar installation and technology services across Nigeria. This promotional video campaign translates everyday disruptions caused by unreliable electricity — darkened living rooms, stalled work, and salon outages — into a reassuring, end-to-end solar narrative covering energy assessment, equipment selection and procurement, professional installation, and ongoing post-installation support.",
        mandate:
          "Lead every phase from scriptwriting and character planning through Google Flow scene generation, visual error correction, ElevenLabs voice direction, CapCut sound design, branded closing graphics, and separate 16:9 and 9:16 masters introducing instalment financing via “Go Solar. Spread the Cost.”",
        scopeLabel: "Project role & tools",
        scopeValue:
          "Creative direction, script, AI scenes, voice & edit · Google Flow, ElevenLabs & CapCut",
      },
      challengesHeading: "Communicating a complete solar service fast — without looking generic.",
      challenges: [
        {
          num: "01",
          title: "Capturing attention immediately on relatable power pain",
          body: "Viewers ignore dry technical solar pitches unless the opening seconds feel unmistakably real to Nigerian homes and small businesses.",
        },
        {
          num: "02",
          title: "Explaining four full service stages concisely",
          body: "Beyond selling panels, the story had to show energy assessment, proper equipment procurement, professional installation, and ongoing after-install support.",
        },
        {
          num: "03",
          title: "Introducing instalment financing without slowing the story",
          body: "The commercial needed to lower perceived upfront cost clearly through “Go Solar. Spread the Cost.” while directing viewers straight to the website.",
        },
        {
          num: "04",
          title: "Eliminating subtle AI generation artefacts before launch",
          body: "Raw generated footage required manual review to darken outage shadows, remove an unintended duplicate customer in a salon scene, and correct unrealistic equipment proportions.",
        },
      ],
      research: {
        heading: "Why careful direction and editing decide whether AI ads feel believable.",
        insights: [
          {
            title: "Start with human disruption before hardware",
            body: "Families sitting in sudden darkness and frustrated workers anchor emotional recognition far faster than opening on rooftop panels.",
          },
          {
            title: "Post-production QA separates craft from raw AI clips",
            body: "Fixing shadows, cutting duplicate background figures, and tightening hardware proportions protects client credibility on every pause frame.",
          },
          {
            title: "Vertical ads need dedicated reframing, not auto-crops",
            body: "Adjusting every shot individually for 9:16 keeps faces, hand actions, and key details framed cleanly on smartphone screens.",
          },
        ],
        inflectionQuote:
          "AI generates the raw footage, but script discipline, shadow fixes, sound pacing, and scene-by-scene reframing turn it into a real commercial.",
        inflectionAttribution: "Creative direction note · IST AI Solar Video Campaign",
      },
      strategyHeading: "Four production stages from blank script to dual-format delivery.",
      strategy: [
        {
          num: "01",
          title: "Script, characters & prompts",
          body: "Planned every scene, character trait, action, lighting cue, and line of dialogue upfront to preserve continuity inside Google Flow.",
        },
        {
          num: "02",
          title: "Visual cleanup & refinement",
          body: "Darkened shadows for believable power-cut moments, reframed the salon clip to drop a duplicate customer, and refined equipment proportions.",
        },
        {
          num: "03",
          title: "Voice, music & pacing",
          body: "Produced natural narration with ElevenLabs, then assembled dialogue, music, sound effects, and tight rhythmic cuts inside CapCut.",
        },
        {
          num: "04",
          title: "Dual-format campaign pack",
          body: "Exported a 16:9 horizontal master plus an individually reframed 9:16 vertical mobile advert closing on IST’s financing website CTA.",
        },
      ],
      solutionHeading: "Horizontal master, vertical cut and scene craft.",
      galleryViews: [
        {
          id: "horizontal",
          label: "Horizontal Master · 16:9",
          src: "/work/ist-solar-video.webp",
          videoSrc: hUrl,
          alt: "Integrated Solutions Technology horizontal 16:9 solar promotional video",
          caption:
            "Full cinematic widescreen advert moving from everyday blackout frustration through assessment, procurement, installation, and the “Go Solar. Spread the Cost.” end card.",
          businessReason:
            "Built for website hero embeds, YouTube placements, presentations, and client briefings where full widescreen storytelling carries authority.",
        },
        {
          id: "vertical",
          label: "Vertical Cut · 9:16",
          src: poster(vUrl, 8, 720),
          videoSrc: vUrl,
          portrait: true,
          alt: "Integrated Solutions Technology vertical 9:16 mobile solar promotional video",
          caption:
            "Individually reframed 9:16 vertical edition engineered for mobile screens so faces, actions, and key details stay crisp inside Stories, Reels, and WhatsApp Status.",
          businessReason:
            "Prevents cropped subjects and awkward framing on phone-first social channels where most Nigerian viewers watch ads.",
        },
        {
          id: "craft",
          label: "Scene & Visual Craft",
          src: poster(hUrl, 44, 1400),
          alt: "Residential solar scene from Integrated Solutions Technology promotional video",
          caption:
            "Sunlit neighbourhood payoff frame contrasting directly against the darkened opening power-outage sequence after shadow grading and pacing refinement.",
          businessReason:
            "Connects relatable local architecture directly to IST’s residential and commercial solar track record.",
        },
      ],
      designSystem: {
        heading: "IST brand continuity from outage shadows to bright solar payoff.",
        rationale:
          "Cool outage slate anchors early disruption scenes, warm off-white balances daytime neighbourhood payoffs, deep navy grounds the closing card, and IST solar orange energises the financing call to action.",
        swatches: [
          { name: "IST Deep Navy", hex: "#07273C", role: "Closing card & authority" },
          { name: "Solar Orange", hex: "#F58220", role: "Financing headline & CTA" },
          { name: "Warm Off-White", hex: "#FAF8F5", role: "Daytime clarity & text" },
          { name: "Outage Slate", hex: "#111827", role: "Opening blackout tone" },
        ],
        typeSpecimen: {
          family: "Clean Bold Sans · Campaign End Card",
          sample: "Go solar. Spread the cost.",
          meta: "Paired clearly with the website destination and concise eligibility disclosure on the closing frame.",
        },
        principles: [
          { icon: "sun", text: "Story moves from outage to relief" },
          { icon: "eye", text: "Every frame reviewed for artefacts" },
          { icon: "zap", text: "Tailored separately for 16:9 and 9:16" },
        ],
      },
      journeyHeading: "How the advert moves viewers from outage fatigue to action.",
      journey: [
        {
          step: "01",
          stage: "Hook With Reality",
          mindset: "Viewer recognises the frustration of an unexpected blackout immediately.",
          uxDecision: "Shadow-graded home and workplace outage shots opening the advert.",
          frictionRemoved: "Earns emotional buy-in before introducing technical solar terms.",
        },
        {
          step: "02",
          stage: "Explain Full Scope",
          mindset: "Buyer wants confidence someone handles sizing, sourcing, and upkeep properly.",
          uxDecision: "Narrated sequence covering assessment, equipment selection, install, and support.",
          frictionRemoved: "Addresses fears of poorly sized systems or disappearing installers.",
        },
        {
          step: "03",
          stage: "Lower Cost Barrier",
          mindset: "Prospect assumes quality solar requires full upfront cash.",
          uxDecision: "Branded closing message introducing “Go Solar. Spread the Cost.” financing.",
          frictionRemoved: "Frames instalment payments simply and transparently with eligibility note.",
        },
        {
          step: "04",
          stage: "Drive to Website",
          mindset: "Interested viewer taps from phone or desktop to check options.",
          uxDecision: "Clean end card directing traffic straight to IST’s website across both formats.",
          frictionRemoved: "Bridges social video awareness directly into the online energy qualifier.",
        },
      ],
      technology: {
        heading: "End-to-end AI film pipeline grounded in hands-on editing craft.",
        summary:
          "Combined structured pre-production with Google Flow, ElevenLabs, and CapCut — followed by frame-by-frame visual QA and dedicated vertical reframing.",
        stack: [
          "Script & Dialogue Plan",
          "Google Flow Scenes",
          "ElevenLabs Voice-Over",
          "CapCut Final Edit",
          "Shadow & Colour Fixes",
          "Duplicate Figure Cleanup",
          "Music & SFX Sync",
          "16:9 + 9:16 Masters",
        ],
        standards: [
          {
            title: "Character & scene continuity",
            detail: "Detailed prompts directed lighting, framing, actions, and character consistency before assembly.",
          },
          {
            title: "Frame-level visual QA",
            detail: "Reframed the salon shot to remove an unintended duplicate customer and refined equipment scale.",
          },
          {
            title: "Scene-by-scene 9:16 reframing",
            detail: "Every vertical cut was adjusted individually so faces and actions stay clear on phones.",
          },
          {
            title: "Honest validation scope",
            detail: "Highlights verified production deliverables and narrative craft without fabricated ad-spend metrics.",
          },
        ],
      },
      transformationHeading: "Before and after: AI footage to broadcast-ready advert.",
      transformation: [
        {
          dimension: "Power-cut mood",
          before: "Raw generated rooms appearing too bright to sell a believable blackout.",
          after: "Shadow-adjusted grading creating immediate outage realism and contrast.",
        },
        {
          dimension: "Visual continuity",
          before: "Salon scene carrying an unintended duplicate customer and skewed hardware proportions.",
          after: "Carefully reframed shots and refined equipment sizing protecting brand credibility.",
        },
        {
          dimension: "Audio & pacing",
          before: "Unassembled silent AI clips lacking emotional arc or timing.",
          after: "ElevenLabs narration tightly aligned with music, sound effects, and brisk cuts in CapCut.",
        },
        {
          dimension: "Mobile distribution",
          before: "Single wide 16:9 export awkwardly cropping people on phone feeds.",
          after: "Dedicated 9:16 vertical edit reframed shot by shot with branded financing CTA.",
        },
      ],
      outcomesHeading: "Campaign deliverables and strategic value.",
      outcomes: [
        {
          category: "Core deliverable",
          status: "Delivered",
          title: "Horizontal 16:9 cinematic master",
          detail: "Full story-driven solar promotional video ready for web, YouTube, and presentations.",
        },
        {
          category: "Mobile adaptation",
          status: "Delivered",
          title: "Reframed vertical 9:16 cut",
          detail: "Dedicated phone-first edit keeping faces, actions, and financing CTA clearly visible.",
        },
        {
          category: "Production craft",
          status: "Delivered",
          title: "End-to-end audio & visual polish",
          detail: "Combines directed AI scenes, ElevenLabs voice-over, CapCut sound design, and closing graphics.",
        },
        {
          category: "Funnel synergy",
          status: "Target",
          title: "Direct bridge to web qualifier",
          detail: "Connects “Go Solar. Spread the Cost.” awareness directly into IST’s website enquiry flow.",
        },
      ],
      closeLine1: "Need a campaign film",
      closeLine2: "in 16:9 and 9:16",
      closeSub:
        "From script and AI scene production to frame-level correction, voice direction, and dual-format editing ready to launch.",
      ctaLabel: "Scope an AI video campaign",
      exploreLabel: "Explore AI video advertising",
    };
  })(),
};
