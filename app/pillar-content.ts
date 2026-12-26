import { closingFilms, poster } from "./closing-media";
import { reels } from "./reels";

export type PillarSlug =
  | "creative-production"
  | "artificial-intelligence"
  | "digital-technology"
  | "marketing-growth";

export type ProcessIcon =
  | "filePen"
  | "panels"
  | "scissors"
  | "workflow"
  | "flask"
  | "shield"
  | "compass"
  | "layers"
  | "rocket"
  | "target"
  | "megaphone"
  | "trending";

export type GalleryItem = {
  kind: "link";
  wide: boolean;
  href: string;
  image: string;
  label: string;
  summary: string;
  position?: string;
};

export type ProcessStep = {
  icon: ProcessIcon;
  name: string;
  body: string;
};

export type PillarEditorialBlock = {
  title: string;
  paragraphs: string[];
  points?: string[];
};

export type PillarConfig = {
  slug: PillarSlug;
  brief: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
  hero: {
    lines: [string, string];
    subtitle: string;
    cta: string;
    watchLabel: string;
    video: string;
    poster: string;
    mobilePosition: string;
    mobileTitleSize: string;
  };
  reelLabel: string;
  clips: { title: string; src: string; poster: string }[];
  matrixLabel: string;
  panels: {
    title: string;
    copy: string;
    links: string[];
    images: [string, string, string];
    imagePosition?: string;
  }[];
  gallery: {
    label: string;
    heading: [string, string];
    items: GalleryItem[];
  };
  process: {
    id: string;
    heading: string;
    steps: [ProcessStep, ProcessStep, ProcessStep];
  };
  editorial: {
    heading: [string, string];
    lead: string;
    blocks: PillarEditorialBlock[];
    guides: {
      href: string;
      title: string;
    }[];
  };
  notes: {
    heading: [string, string];
    questions: [string, string][];
    nextHref: string;
    nextLabel: string;
  };
  close: {
    heading: [string, string];
    cta: string;
  };
};

export const pillarContent: Record<PillarSlug, PillarConfig> = {
  "creative-production": {
    slug: "creative-production",
    brief: "/contact?service=creative-production",
    seo: {
      metaTitle: "Creative Production & AI Video Agency in Nigeria",
      metaDescription:
        "Commercial films, ARCON-ready AI video ads, motion graphics, and brand storytelling built in Nigeria to turn attention into measurable sales.",
    },
    hero: {
      lines: ["Creative &", "Production"],
      subtitle:
        "We make films, ads and motion graphics that give people a reason to remember your brand.",
      cta: "Start a project",
      watchLabel: "Watch reel",
      video: reels[5],
      poster: "/reel/5.webp",
      mobilePosition: "66% center",
      mobileTitleSize: "15vw",
    },
    reelLabel: "Creative production reel",
    clips: [
      { title: "Couture", src: reels[5], poster: "/reel/5.webp" },
      { title: "Electric motion", src: reels[1], poster: "/reel/1.webp" },
      { title: "Botanical serum", src: reels[0], poster: "/reel/0.webp" },
    ],
    matrixLabel: "Creative services",
    panels: [
      {
        title: "Brand storytelling",
        copy: "Find the moment that explains why your brand exists. We turn it into a script, a visual direction and a story people can retell.",
        links: ["brand-storytelling"],
        images: ["/0.webp", "/reel/5.webp", "/1.webp"],
      },
      {
        title: "Film production",
        copy: "Choose a live shoot, an AI production or a blend of both.",
        links: ["ai-video-ads", "commercial-video-production"],
        images: ["/reel/0.webp", "/0.webp", "/reel/1.webp"],
      },
      {
        title: "Motion graphics",
        copy: "Show how a product works with animated type, illustrations and sequences built around your message.",
        links: ["motion-graphics"],
        images: ["/reel/3.webp", "/reel/4.webp", "/reel/2.webp"],
      },
      {
        title: "Creative campaigns",
        copy: "Carry a single idea from a launch film to short edits, product imagery and social ads.",
        links: ["creative-campaigns"],
        images: ["/1.webp", "/reel/1.webp", "/0.webp"],
      },
    ],
    gallery: {
      label: "Case studies",
      heading: ["Case", "studies"],
      items: [
        {
          kind: "link",
          wide: true,
          href: "/work/apex-ev-coupe",
          image: "/reel/1.webp",
          label: "Electric Motion Coupe",
          summary:
            "Liquid-silver automotive lighting engineered to stop a muted launch feed.",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/aero",
          image: "/0.webp",
          label: "Aero Eyewear",
          summary:
            "High-contrast editorial campaign art direction framed for Reels, Meta feeds, and web headers.",
          position: "top",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/ist-solar-video",
          image: "/work/ist-solar-video.webp",
          label: "IST — AI Solar Video Campaign",
          summary:
            "Horizontal and vertical AI commercial turning everyday power outages into solar financing clarity.",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/couture-silk",
          image: "/reel/5.webp",
          label: "Couture Motion Film",
          summary:
            "Slow-motion terracotta silk and sandstone architecture earning immediate feed pause.",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/sevora-serum",
          image: "/reel/0.webp",
          label: "Sévora Botanical Serum",
          summary:
            "Tactile botanical macro film lighting turning a skincare launch into sensory proof.",
        },
      ],
    },
    process: {
      id: "production-process",
      heading: "From brief to final cut",
      steps: [
        {
          icon: "filePen",
          name: "The brief",
          body: "What should someone remember after six seconds? We agree on the audience, the message and where the film will run.",
        },
        {
          icon: "panels",
          name: "The storyboard",
          body: "Review the script and key frames before production. We decide what to film, generate or animate for each shot.",
        },
        {
          icon: "scissors",
          name: "The edit",
          body: "We shape the pace, colour and sound, then prepare the agreed versions for your channels.",
        },
      ],
    },
    editorial: {
      heading: ["Built to hold", "attention"],
      lead: "Modern audiences in Lagos, Abuja and global markets decide inside three seconds whether to keep watching or scroll past. We plan every commercial film, AI video advert and motion asset around one clear buyer decision.",
      blocks: [
        {
          title: "AI video, live action or hybrid — matched to what buyers must believe",
          paragraphs: [
            "Shooting a full location commercial for every campaign angle ties up capital before you know which message converts. Conversely, relying blindly on unedited AI clips risks inconsistent faces, warped products and fragile brand credibility.",
            "Our production team pairs each medium with its strength: AI scene generation visualizes costly worlds and rapid hook variations, live cameras prove physical workmanship and real customer stories, and hybrid edits combine both inside one disciplined storyboard.",
          ],
          points: [
            "ARCON vetting readiness built into pre-production through locally directed scripts, verified claims and storyboard documentation.",
            "Frame-by-frame visual continuity review removing duplicate figures, lighting mismatches and product distortion before launch.",
            "Native 16:9 widescreen, 4:5 feed and 9:16 vertical masters reframed individually with platform safe-zone captions.",
          ],
        },
        {
          title: "Motion graphics that clarify complex B2B and fintech offers",
          paragraphs: [
            "When your product lives behind APIs, dashboards or payment rails, talking-head footage rarely explains what actually happens. Our muted-first motion graphics turn invisible software workflows into sharp visual stories prospects grasp in under sixty seconds — modular enough to swap updated UI screens later without booking a reshoot.",
          ],
        },
        {
          title: "Creative proven across real Nigerian campaigns",
          paragraphs: [
            "On our Integrated Solutions Technology AI solar video campaign, everyday power-outage frustration led directly into clear instalment-financing storytelling across horizontal and vertical masters. For Aero Eyewear and Sola Skin, controlled colour tension and lighting carried seamlessly from social hooks to product pages so momentum stayed intact after the click.",
          ],
        },
        {
          title: "How we structure campaigns for testing and longevity",
          paragraphs: [
            "Too many brands spend an entire quarter’s production budget on one master film with zero cutdowns, leaving performance marketing teams guessing when ad fatigue sets in. Before generating or filming a single frame, we lock the buyer tension, mandatory legal claims, voice cadence and placement grid so one shoot produces a full quarter of adaptable creative.",
            "Every commercial engagement ships cleanly with separate voice-over, music and captionless stems alongside graded stills and short silent web loops — keeping your website fast while letting your team refresh seasonal promos or phone numbers without starting over.",
          ],
          points: [
            "Multiple 3-second opening hooks testing problem disruption, cost framing and visual proof against the same core offer.",
            "Authentic Nigerian English and cadence tuning so narration feels grounded and credible across television, YouTube and mobile feeds.",
            "Clear commercial usage rights, project archives and platform-safe caption files (SRT/VTT) supporting silent autoplay and accessibility.",
            "Direct alignment between opening ad promise and landing-page headline so paid clicks convert instead of bouncing.",
          ],
        },
        {
          title: "Who our creative production team partners with",
          paragraphs: [
            "We work with energy contractors, fintech platforms, consumer brands, logistics firms and ambitious B2B companies across Lagos, Abuja, Port Harcourt and international markets that need studio-grade creative speed without agency bureaucracy. Whether you need a flagship product launch film, a modular software explainer or an ongoing batch of tested social adverts, we scope deliverables honestly against budget, timeline and channel goals before cameras roll or prompts render.",
            "Social ad batches typically deliver within 3 to 5 business days after script approval, while full narrative AI commercials run 1 to 2 weeks and bespoke motion-graphics explainers span 3 to 5 weeks. Send us your launch date, target channels, product photos and the #1 buying doubt your audience carries — our creative director will return a practical scope comparing AI, live-action and hybrid options with zero inflated production bloat.",
          ],
        },
      ],
      guides: [
        {
          href: "/blog/ai-video-advertising-cost-nigeria",
          title: "AI Video Advertising Cost in Nigeria: Traditional Film vs. AI Commercials",
        },
        {
          href: "/blog/motion-graphics-vs-live-action-b2b",
          title: "Motion Graphics vs. Live Action for B2B & Fintech Explainers",
        },
      ],
    },
    notes: {
      heading: ["Before we", "shoot"],
      questions: [
        [
          "Can you work with our existing footage?",
          "Yes. Send a sample and tell us where the finished piece will run. We’ll check the picture, sound, available formats and usage rights before planning any new shots.",
        ],
        [
          "Should we use AI or film on location?",
          "Use a shoot for a product demonstration or a real customer story. AI can help explore a setting, visual effect or variation. We can combine both around the same storyboard.",
        ],
        [
          "What does production cost?",
          "The quote depends on the shoot, cast, locations, licensing, animation and number of edits. Share your launch date, budget range and placements so we can propose a scope.",
        ],
        [
          "Which formats do you deliver?",
          "We can prepare widescreen films, vertical ads, square edits, captions and shorter cuts. Your brief sets out the agreed lengths, formats and review rounds.",
        ],
        [
          "Can you run the campaign too?",
          "Yes. We can scope paid search, social advertising and campaign measurement alongside production.",
        ],
      ],
      nextHref: "/services/marketing-growth",
      nextLabel: "Explore Marketing & Growth",
    },
    close: {
      heading: ["What are you", "making next?"],
      cta: "Start a creative brief",
    },
  },

  "artificial-intelligence": {
    slug: "artificial-intelligence",
    brief: "/contact?service=artificial-intelligence",
    seo: {
      metaTitle: "Custom AI Development & WhatsApp AI Agents Nigeria",
      metaDescription:
        "Deploy grounded WhatsApp AI agents, NDPA-compliant private RAG document search, and CRM automation built around human-in-the-loop controls.",
    },
    hero: {
      lines: ["Artificial", "Intelligence"],
      subtitle:
        "We build custom AI tools and connected workflows that handle enquiries, retrieve approved answers and give your team time back.",
      cta: "Discuss an AI project",
      watchLabel: "Watch AI showcase",
      video: reels[6],
      poster: "/reel/6.webp",
      mobilePosition: "50% center",
      mobileTitleSize: "12.4vw",
    },
    reelLabel: "Artificial intelligence concept showcase",
    clips: [
      { title: "Auren AI assistant", src: reels[2], poster: "/reel/2.webp" },
      {
        title: "Connected AI interfaces",
        src: reels[6],
        poster: "/reel/6.webp",
      },
      {
        title: "Mobile workflow systems",
        src: closingFilms[0],
        poster: poster(closingFilms[0], 7, 1400),
      },
    ],
    matrixLabel: "Artificial intelligence services",
    panels: [
      {
        title: "Custom AI",
        copy: "Build tools around your documents, workflows and business rules — from internal knowledge search to specialist drafting.",
        links: ["custom-ai-development"],
        images: [
          "/work/energychain.webp",
          "/reel/2.webp",
          "/industries/technology.webp",
        ],
        imagePosition: "top",
      },
      {
        title: "Agents & automation",
        copy: "Route enquiries, prepare responses and hand off exceptions to a named reviewer with clear approval limits.",
        links: ["ai-agents", "ai-automation"],
        images: [
          "/reel/6.webp",
          "/industries/professional-services.webp",
          "/reel/2.webp",
        ],
      },
      {
        title: "AI integrations",
        copy: "Put answers inside the website, CRM or software your team already opens each morning, with user-level permissions.",
        links: ["ai-integrations"],
        images: [
          "/industries/technology.webp",
          "/work/ideal.webp",
          "/reel/3.webp",
        ],
        imagePosition: "top",
      },
      {
        title: "AI consulting",
        copy: "Compare candidate use cases, data readiness and delivery costs so your first pilot solves a real bottleneck.",
        links: ["ai-consulting"],
        images: [
          "/industries/professional-services.webp",
          "/industries/financial-services.webp",
          "/reel/2.webp",
        ],
      },
    ],
    gallery: {
      label: "AI in practice",
      heading: ["AI in", "practice"],
      items: [
        {
          kind: "link",
          wide: true,
          href: "/work/energychain",
          image: "/work/energychain.webp",
          label: "EnergyChain",
          summary:
            "Deterministic AI infrastructure and Python SDK built for multi-site energy workflows.",
          position: "top",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/lovi",
          image: "/work/lovi-stage.webp",
          label: "Lovi",
          summary:
            "AI-powered skincare diagnostics and personalized daily routine companion.",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/auren-ai-spot",
          image: "/reel/2.webp",
          label: "Auren AI Assistant",
          summary:
            "Making conversational AI enquiry handling and booking tangible in seconds.",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/kestrel-field",
          image: "/work/kestrel-field-stage.webp",
          label: "Kestrel Field",
          summary:
            "Offline-first field operations and intelligent inspection workflows for distributed teams.",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/studio-ai-trio",
          image: "/reel/6.webp",
          label: "Studio AI Trio",
          summary:
            "Multi-industry AI, fintech, and commerce capabilities unified inside one showcase.",
        },
      ],
    },
    process: {
      id: "ai-process",
      heading: "From workflow to live pilot",
      steps: [
        {
          icon: "workflow",
          name: "Map the queue",
          body: "Start with one frequent task your team already judges well. We trace the inputs, data sources and where a human must approve an action.",
        },
        {
          icon: "flask",
          name: "Test a pilot",
          body: "Build a small prototype on representative examples, count corrections and verify when the assistant stops and escalates to a person.",
        },
        {
          icon: "shield",
          name: "Connect & monitor",
          body: "Integrate the approved workflow into your existing tools with clear permissions, activity logs and ongoing review.",
        },
      ],
    },
    editorial: {
      heading: ["Practical AI with", "clear guardrails"],
      lead: "Businesses rarely lose money because an AI model lacks imagination — they lose money when ungrounded bots invent prices, expose internal files or stall high-value enquiries after hours. We engineer dependable systems shaped around real operations.",
      blocks: [
        {
          title: "WhatsApp AI agents built on Meta’s official Cloud API",
          paragraphs: [
            "Across Nigeria, buying conversations start on WhatsApp late at night and over weekends. Unofficial browser-scraping bots risk permanent number bans, while rigid menu trees frustrate ready-to-buy customers.",
            "We build conversational agents on Meta’s official WhatsApp Business Platform that understand Nigerian English and Pidgin, verify prices and stock against live databases, sync qualified leads straight into HubSpot or Zoho CRM, and generate Paystack payment links only after deterministic stock checks.",
          ],
          points: [
            "Zero invented prices, discounts or delivery dates — every number resolves from approved source tables.",
            "Explicit human handoff rules routing refunds, bulk B2B tenders and urgent complaints straight to a named owner.",
            "Structured transcript logging and spending caps keeping API costs predictable as enquiry volume grows.",
          ],
        },
        {
          title: "Private document search (RAG) aligned with NDPA 2023",
          paragraphs: [
            "Staff pasting confidential tenders, HR files or pricing sheets into consumer chatbots create immediate Shadow AI risk. Our private Retrieval-Augmented Generation workspaces keep company knowledge isolated with metadata-level RBAC permissions, exact page or row citations and Zero Data Retention enterprise APIs aligned with Nigeria’s NDPA 2023 and GAID 2025.",
          ],
        },
        {
          title: "Deterministic engineering before language generation",
          paragraphs: [
            "That separation drives our EnergyChain infrastructure work: typed Python contracts normalize incoming feeds, read-only tools run verified math and human approvals gate physical actions. Start with one high-volume queue, score accuracy on real historical cases and scale once numbers earn trust.",
          ],
        },
        {
          title: "Connecting AI directly to the software your staff already use",
          paragraphs: [
            "An intelligent tool sitting in an isolated browser tab rarely improves daily productivity. We wire approved AI workflows straight into HubSpot, Zoho CRM, Google Workspace, Slack, WhatsApp Business and internal PostgreSQL portals using resilient webhooks, retry handling and clear role-based authentication.",
            "Rather than pitching sweeping company-wide transformations that stall in meetings, we run focused pilots with measurable acceptance criteria. During shadow testing, we replay anonymized real enquiries — including typos, incomplete descriptions and edge cases — comparing drafted outputs against senior staff judgement before connecting live customers.",
          ],
          points: [
            "Automated after-hours qualification turning late-night WhatsApp messages into structured CRM leads ready for morning follow-up.",
            "Hybrid vector and exact-keyword retrieval so policy names, part codes and invoice numbers always match precisely.",
            "Clear escalation triggers handing angry complaints, refund disputes and bulk tenders smoothly to human leads with concise summaries.",
            "Documented API architecture, encrypted backups and model-gateway flexibility preventing lock-in to any single AI provider.",
          ],
        },
        {
          title: "Practical AI adoption built for Nigerian operations",
          paragraphs: [
            "From solar installers and equipment-rental teams to clinics, real estate agencies, distributors and enterprise IT contractors, we focus on repetitive bottlenecks where faster replies and verified retrieval produce immediate time savings. Every engagement includes honest build-vs-buy guidance so you invest only where automation beats a simple workflow rule or existing SaaS feature.",
            "Focused pilots typically move from workflow mapping and source cleanup to shadow testing and controlled soft launch inside 3 to 6 weeks. Begin by running off-hours traffic or a single department library first, review weekly transcripts and citation accuracy alongside your team lead, and expand access only after real handling times, safe escalations and budget caps prove dependable in daily operation.",
          ],
        },
      ],
      guides: [
        {
          href: "/blog/whatsapp-ai-agent-nigeria-business-guide",
          title: "How to Build a WhatsApp AI Agent for Your Business in Nigeria",
        },
        {
          href: "/blog/private-ai-internal-documents-rag-ndpa",
          title: "Private AI Over Company Documents (RAG): Security & NDPA Guide",
        },
      ],
    },
    notes: {
      heading: ["Before we", "automate"],
      questions: [
        [
          "Where is AI worth the cost?",
          "Pick a frequent task with a clear right answer. Include review time, mistakes and software costs when comparing the pilot with today’s process.",
        ],
        [
          "Do we need a clear AI brief first?",
          "No. Begin with a task that takes too much time or a queue that repeatedly stalls. Discovery establishes whether AI is the right tool and what a small pilot should cover.",
        ],
        [
          "Will an AI agent act without approval?",
          "Only actions you explicitly approve should run automatically. Pricing exceptions, refunds and irreversible commitments stay with a named reviewer.",
        ],
        [
          "Can it connect to our existing tools?",
          "We assess your CRM, inbox and software APIs, permissions and data formats first. Where older systems lack live APIs, a scheduled export or read-only sync is often safer.",
        ],
        [
          "How is our business information handled?",
          "Before deployment, we define which sources the system may access, which providers process data and the retention and permission rules for your team.",
        ],
      ],
      nextHref: "/services/digital-technology",
      nextLabel: "Explore Digital & Technology",
    },
    close: {
      heading: ["Which task slows", "your team down?"],
      cta: "Discuss an AI project",
    },
  },

  "digital-technology": {
    slug: "digital-technology",
    brief: "/contact?service=digital-technology",
    seo: {
      metaTitle: "Enterprise Websites, Next.js & Custom Software Nigeria",
      metaDescription:
        "High-speed Next.js enterprise websites, Paystack e-commerce storefronts, custom portals, and offline-ready mobile apps engineered for conversion.",
    },
    hero: {
      lines: ["Digital &", "Technology"],
      subtitle:
        "We design and build enterprise websites, online stores and custom software around the decisions your customers and teams make every day.",
      cta: "Plan your digital project",
      watchLabel: "Watch product reel",
      video: closingFilms[1],
      poster: poster(closingFilms[1], 7, 1400),
      mobilePosition: "50% center",
      mobileTitleSize: "13.4vw",
    },
    reelLabel: "Digital product showcase",
    clips: [
      {
        title: "Platform showcase",
        src: closingFilms[1],
        poster: poster(closingFilms[1], 7, 1400),
      },
      { title: "Velora Energy web", src: reels[4], poster: "/reel/4.webp" },
      { title: "Novera mobile app", src: reels[3], poster: "/reel/3.webp" },
    ],
    matrixLabel: "Digital and technology services",
    panels: [
      {
        title: "Enterprise websites",
        copy: "Fast Next.js sites with reusable sections, structured content and publishing controls built for busy marketing teams.",
        links: ["enterprise-websites"],
        images: ["/work/ist.webp", "/work/ideal.webp", "/work/auxano.webp"],
        imagePosition: "top",
      },
      {
        title: "E-commerce",
        copy: "Mobile-first storefronts built around how customers compare products, check delivery costs and pay in Nigeria and overseas.",
        links: ["ecommerce-development"],
        images: [
          "/work/itshop.webp",
          "/industries/retail-ecommerce.webp",
          "/work/itshop-mobile.webp",
        ],
        imagePosition: "top",
      },
      {
        title: "Software & apps",
        copy: "Replace fragile spreadsheets with role-based portals and mobile apps designed to survive unreliable connections.",
        links: ["custom-software", "mobile-applications"],
        images: ["/reel/3.webp", "/reel/4.webp", "/reel/6.webp"],
      },
      {
        title: "UI/UX design",
        copy: "Observe real tasks, prototype clearer routes and hand engineering teams a documented, accessible interface system.",
        links: ["ui-ux-design"],
        images: [
          "/work/ist-mobile.webp",
          "/work/ideal-mobile.webp",
          "/work/auxano-mobile.webp",
        ],
        imagePosition: "top",
      },
    ],
    gallery: {
      label: "Client platforms",
      heading: ["Client", "platforms"],
      items: [
        {
          kind: "link",
          wide: true,
          href: "/work/ist",
          image: "/work/ist.webp",
          label: "Integrated Solutions Technology",
          summary:
            "Enterprise solar and infrastructure platform guiding corporate buyers from intent to site survey.",
          position: "top",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/itshop",
          image: "/work/itshop-mobile.webp",
          label: "ITShop Rentals",
          summary:
            "B2B IT hardware rental catalogue with instant duration estimator and corporate quote flow.",
          position: "top",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/ideal",
          image: "/work/ideal.webp",
          label: "Ideal Solutions",
          summary:
            "Data centre and IT infrastructure showcase built for enterprise procurement teams.",
          position: "top",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/auxano",
          image: "/work/auxano-mobile.webp",
          label: "Auxano Solutions",
          summary:
            "Engineering and industrial services web platform built for clarity and credibility.",
          position: "top",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/ember",
          image: "/work/ember-stage.webp",
          label: "Ember",
          summary:
            "Android daily Bible reading habit app with streaks, milestones, and church groups.",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/velta",
          image: "/work/velta-stage.webp",
          label: "Velta",
          summary:
            "Multi-currency fintech mobile experience engineered for speed and clarity.",
        },
      ],
    },
    process: {
      id: "digital-process",
      heading: "From first path to launch",
      steps: [
        {
          icon: "compass",
          name: "Map the journeys",
          body: "A buyer may need a specification, a quote or a quick reorder. We map those paths and content structures before the first layout.",
        },
        {
          icon: "layers",
          name: "Prototype & build",
          body: "Test key screens early, then build the interface, CMS templates and payment or CRM integrations cleanly for real devices.",
        },
        {
          icon: "rocket",
          name: "Migrate & support",
          body: "Protect existing traffic with tested redirects, verify every form and checkout flow and hand over clear editor guidance.",
        },
      ],
    },
    editorial: {
      heading: ["Engineering built", "for real speed"],
      lead: "A website or internal platform succeeds when buyers find clarity fast on mobile data and staff stop relying on fragile spreadsheets. We design and ship Next.js web platforms, commerce stores, custom portals and mobile apps built to last.",
      blocks: [
        {
          title: "Next.js enterprise websites tuned for Nigerian mobile buyers",
          paragraphs: [
            "Bloated template websites loaded with dozens of plugins feel acceptable on office fiber yet stall on commuter 4G connections. We build pre-rendered Next.js sites with compressed modern imagery, structured Sanity headless CMS workflows and clean semantic architecture so marketing teams publish safely without breaking layout speed or search rankings.",
          ],
          points: [
            "Intent-triage page structure guiding corporate buyers straight to quotes, specs or site assessments.",
            "Zero-loss SEO migration mapping legacy URLs cleanly through permanent 308 redirects and canonical checks.",
            "Integrated Cloudflare Turnstile protection, branded transactional emails and CRM-ready lead routing.",
          ],
        },
        {
          title: "Custom software and portals that curb USD SaaS sprawl",
          paragraphs: [
            "Standard back-office tools like email and payroll belong on reliable SaaS. Core revenue workflows — multi-tier bulk pricing, approval chains, branch stock or adaptive NIN/RC checks — quickly outgrow disconnected subscriptions carrying compounding USD per-seat forex exposure.",
            "Owning a modular portal flips rising license fees into a predictable business asset with full IP ownership and zero extra charge as headcount expands.",
          ],
        },
        {
          title: "Proven across corporate, rental and mobile products",
          paragraphs: [
            "We structured 38+ energy and IT pages for Integrated Solutions Technology, engineered self-serve Paystack rental booking for ITShop Rentals, sharpened procurement trust for Ideal Solutions and Auxano Solutions, and built mobile experiences including Ember, Kestrel Field and Velta designed around real connectivity constraints.",
          ],
        },
        {
          title: "Security, accessibility and long-term editorial control",
          paragraphs: [
            "Enterprise decision-makers inspect far more than surface visual polish. Procurement teams, CTOs and compliance leads verify fast Core Web Vitals, clean mobile accessibility, structured data integrity and clear ownership of code and domains before signing off.",
            "Every digital build ships directly under your company’s cloud, DNS and repository accounts with clean documentation, automated staging environments and editor training — ensuring your internal team launches new landing pages, case studies and service updates independently without waiting weeks on a developer queue.",
          ],
          points: [
            "Mobile-first responsive layouts verified across 375px phones, tablets and wide enterprise displays with zero horizontal overflow.",
            "Structured JSON-LD schema, canonical alignment and clean XML sitemaps supporting both Google rankings and AI answer citations.",
            "Paystack, Flutterwave, NIN/RC verification, WhatsApp fast-track and ERP/CRM API integrations engineered with safe retry logic.",
            "Role-based access controls, audit timestamps and automated backup routines aligned with Nigeria Data Protection Act hygiene.",
          ],
        },
        {
          title: "Right-sized architecture from corporate rebuild to custom portal",
          paragraphs: [
            "We scope every engagement around total three-year ownership cost rather than short-term templates. Whether you are replacing an outdated WordPress brochure with a fast Next.js growth platform, launching a mobile e-commerce storefront or consolidating fragile branch spreadsheets into one dependable portal, we deliver clean phases so value reaches your customers and staff early.",
            "Standard corporate rebuilds usually ship within 4 to 6 weeks, growth Next.js platforms with headless CMS governance and SEO migration run 8 to 10 weeks, and multi-role custom portals roll out in testable milestone sprints. Before writing production code, we confirm your URL redirect inventory, required Paystack or CRM integrations, mobile performance budgets and internal publishing workflow so launch day stays calm, measurable and free of surprise regressions.",
          ],
        },
      ],
      guides: [
        {
          href: "/blog/enterprise-website-development-cost-nigeria",
          title: "Enterprise Website Development Cost in Nigeria (2026 Guide)",
        },
        {
          href: "/blog/custom-software-vs-off-the-shelf-saas-nigeria",
          title: "Custom Software vs. Off-the-Shelf SaaS in Nigeria: 3-Year Math",
        },
      ],
    },
    notes: {
      heading: ["Before we", "build"],
      questions: [
        [
          "How do we protect search traffic during a rebuild?",
          "We export the pages that earn visits and enquiries, match every URL to its new home, test redirects end to end and compare search and form performance after launch.",
        ],
        [
          "Can our marketing team update pages without a developer?",
          "Yes. We define editable sections, preview workflows and publishing controls so your team can launch pages within a consistent design system.",
        ],
        [
          "Do we need a mobile app or a mobile website?",
          "Frequent repeat use, offline field work and native device features favour an app. Occasional visitors and search-driven buyers are usually better served by a fast mobile website.",
        ],
        [
          "Can you integrate Paystack and local delivery?",
          "Yes, where supported by your platform and merchant account. We test successful, cancelled and failed payments along with delivery estimates before launch.",
        ],
        [
          "Can you maintain the platform after launch?",
          "Yes. Ongoing support can cover fixes, dependency updates, performance monitoring and planned improvements under a separate support arrangement.",
        ],
      ],
      nextHref: "/services/artificial-intelligence",
      nextLabel: "Explore Artificial Intelligence",
    },
    close: {
      heading: ["What should your", "platform do next?"],
      cta: "Start a digital brief",
    },
  },

  "marketing-growth": {
    slug: "marketing-growth",
    brief: "/contact?service=marketing-growth",
    seo: {
      metaTitle: "B2B Digital Marketing, SEO, GEO & Paid Ads Nigeria",
      metaDescription:
        "Technical SEO, Generative Engine Optimization (GEO), Google & Meta Ads management, and CRM-linked lead generation measured against revenue.",
    },
    hero: {
      lines: ["Marketing &", "Growth"],
      subtitle:
        "We connect search, social campaigns, landing pages and CRM follow-up so attention turns into qualified enquiries and sales.",
      cta: "Talk about your growth",
      watchLabel: "Watch campaign reel",
      video: closingFilms[0],
      poster: poster(closingFilms[0], 7, 1400),
      mobilePosition: "50% center",
      mobileTitleSize: "13.4vw",
    },
    reelLabel: "Campaign and commerce showcase",
    clips: [
      {
        title: "Connected journeys",
        src: closingFilms[0],
        poster: poster(closingFilms[0], 7, 1400),
      },
      { title: "Launch spot", src: reels[1], poster: "/reel/1.webp" },
      { title: "Product commercial", src: reels[0], poster: "/reel/0.webp" },
    ],
    matrixLabel: "Marketing and growth services",
    panels: [
      {
        title: "Paid media",
        copy: "Meet high-intent buyers on search and test creative, audiences and offers across Meta, TikTok and LinkedIn with clear spend limits.",
        links: ["google-ads-management", "meta-ads-management"],
        images: ["/1.webp", "/0.webp", "/reel/1.webp"],
      },
      {
        title: "SEO & GEO",
        copy: "Help search engines and answer systems understand your expertise through sound site structure, original evidence and direct answers.",
        links: ["seo"],
        images: ["/work/ist.webp", "/reel/4.webp", "/work/auxano.webp"],
        imagePosition: "top",
      },
      {
        title: "Lead generation",
        copy: "Connect landing pages, qualification forms and CRM follow-up around what your sales team considers a serious opportunity.",
        links: ["lead-generation"],
        images: [
          "/work/ideal.webp",
          "/industries/logistics-transportation.webp",
          "/industries/professional-services.webp",
        ],
        imagePosition: "top",
      },
      {
        title: "Conversion optimisation",
        copy: "Find where visitors abandon forms and checkouts, then test focused changes against completed orders and qualified calls.",
        links: ["conversion-optimisation"],
        images: [
          "/work/itshop.webp",
          "/reel/3.webp",
          "/industries/retail-ecommerce.webp",
        ],
        imagePosition: "top",
      },
    ],
    gallery: {
      label: "Growth in practice",
      heading: ["Growth in", "practice"],
      items: [
        {
          kind: "link",
          wide: true,
          href: "/work/novera-card",
          image: "/reel/3.webp",
          label: "Novera Mobile Finance",
          summary:
            "Flagship fintech product film built to elevate paid acquisition and brand trust.",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/sola",
          image: "/1.webp",
          label: "Sola Skin",
          summary:
            "Paid-social-to-product-page skincare campaign engineered to preserve buying momentum.",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/tovamart",
          image: "/work/tovamart-stage.webp",
          label: "TovaMart",
          summary:
            "Mobile grocery commerce checkout redesigned to cut abandonment and boost reorders.",
        },
        {
          kind: "link",
          wide: false,
          href: "/work/velora-energy",
          image: "/reel/4.webp",
          label: "Velora Energy",
          summary:
            "Utility-scale energy platform launch film connecting brand clarity to enterprise leads.",
        },
        {
          kind: "link",
          wide: true,
          href: "/work/connected-apps-film",
          image: "/work/connected-apps-film.webp",
          label: "Connected Apps Trio",
          summary:
            "Unified acquisition showcase connecting analytics, property, and booking journeys.",
        },
      ],
    },
    process: {
      id: "growth-process",
      heading: "From first click to sale",
      steps: [
        {
          icon: "target",
          name: "Audit the funnel",
          body: "Review the offer, landing pages, sales cycle and what your team counts as a qualified lead before spending a naira on media.",
        },
        {
          icon: "megaphone",
          name: "Launch & connect",
          body: "Pair focused campaigns with matching landing pages, qualification forms and CRM tracking from first click to sales conversation.",
        },
        {
          icon: "trending",
          name: "Refine on revenue",
          body: "Wait for a full buying cycle, reconcile leads against closed sales by source and shift budget toward what earns profit.",
        },
      ],
    },
    editorial: {
      heading: ["Pipeline you can", "measure cleanly"],
      lead: "Cheap clicks and vanity form fills exhaust sales teams without growing gross profit. We pair technical search visibility, AI answer optimization, disciplined paid media and conversion-ready landing pages directly with real CRM outcomes.",
      blocks: [
        {
          title: "Google Search Ads and Meta Ads working as one system",
          paragraphs: [
            "Google Search captures urgent buyers actively comparing vendors today — higher raw cost per lead, yet far stronger sales close rates. Meta creates demand across scrolling decision-makers and retargets warm visitors at low impression cost.",
            "Rather than treating both channels as rivals, we separate brand from non-brand search, filter non-buyer terms weekly, test fresh short-form Meta hooks and optimize strictly on cost per qualified opportunity once sales feedback arrives.",
          ],
          points: [
            "Dedicated, fast-loading landing pages matching every ad promise instead of leaking spend onto generic homepages.",
            "Purposeful form qualification separating serious budgets from casual browsers before reps pick up the phone.",
            "Transparent billing where media spend goes directly to Google or Meta with FX headroom planned quarterly.",
          ],
        },
        {
          title: "SEO and Generative Engine Optimization (GEO) together",
          paragraphs: [
            "B2B directors now shortlist agencies and suppliers inside ChatGPT, Perplexity and Google AI Overviews before visiting traditional search pages. Our growth stack pairs fast crawlable HTML, canonical hygiene, structured JSON-LD graphs and curated /llms.txt files with original pricing guides, comparisons and proof-backed insights that earn both rankings and AI citations.",
          ],
        },
        {
          title: "Built to lower blended acquisition cost over time",
          paragraphs: [
            "Paid media delivers immediate learning while organic authority compounds month after month. Reconciling both inside your CRM tells leadership precisely which keywords, creatives and pages produce signed contracts — not just monthly impressions.",
          ],
        },
        {
          title: "Conversion architecture and tracking before scaling spend",
          paragraphs: [
            "Sending paid clicks to a slow homepage or an unmeasured WhatsApp button silently wastes a third of your monthly media budget. Before increasing daily spend, we tighten message match between ad headlines and landing pages, defer heavy third-party widgets so mobile load stays crisp, and verify server-side plus browser conversion events together.",
            "Our reporting replaces bloated vanity slides with clear commercial diagnostics: cost per qualified opportunity, lead-acceptance rate by sales rep, assisted revenue from organic guides and real creative fatigue signals showing precisely when to rotate winning hooks.",
          ],
          points: [
            "Topic-cluster editorial planning anchored by local Nigerian pricing guides, comparisons and proof-backed insights that earn organic trust.",
            "Weekly Google Search Terms sweeps eliminating DIY, student, job-seeker and out-of-area waste from high-intent ad groups.",
            "Pre-filled WhatsApp attribution tags and CRM lifecycle stages linking every conversation back to its originating campaign.",
            "Disciplined A/B landing-page and form-friction experiments focused strictly on completed orders and serious sales meetings.",
          ],
        },
        {
          title: "Transparent growth partnerships without guesswork",
          paragraphs: [
            "We never guarantee artificial ranking positions or fabricated lead targets. Instead, we align our work directly with B2B directors, founders and e-commerce operators across Nigeria and global markets around realistic budgets, verifiable pipeline numbers and disciplined monthly iteration — separating platform media spend, creative production and strategy fees cleanly from day one.",
            "Technical SEO fixes, tracking repairs and initial Google Search campaigns go live within the first 2 to 4 weeks, while topic clusters, organic rankings and recurring AI citations compound steadily over 3 to 6 months. Share your average contract value, sales-cycle length, current website URL and primary markets — we will outline the cleanest starting mix between search intent capture, social creative testing and conversion optimization.",
          ],
        },
      ],
      guides: [
        {
          href: "/blog/generative-engine-optimization-geo-guide",
          title: "What Is GEO? How to Get Cited by ChatGPT, Perplexity & Google AI",
        },
        {
          href: "/blog/google-ads-vs-meta-ads-b2b-nigeria",
          title: "Google Ads vs. Meta Ads for B2B Lead Generation in Nigeria",
        },
      ],
    },
    notes: {
      heading: ["Before we", "launch"],
      questions: [
        [
          "When should we increase advertising spend?",
          "Wait for a full buying cycle. Compare profit after delivery and marketing costs, check sales capacity and expand one audience or offer at a time.",
        ],
        [
          "Can you guarantee a set number of sales?",
          "No. Sales depend on the offer, demand, budget, customer journey and fulfilment capacity. We agree clear measures up front and review performance against real revenue.",
        ],
        [
          "Is advertising spend included in your fee?",
          "No. You pay Google, Meta or other platforms directly. Our proposal separates management, creative production and media spend so every cost is clear.",
        ],
        [
          "Do you manage lead qualification and CRM follow-up?",
          "Yes. Qualification forms, routing rules and follow-up sequences can be scoped together, with clear ownership between automation and your sales team.",
        ],
        [
          "Can you improve our landing pages and ad creative too?",
          "Yes. Landing page conversion work and campaign creative can be scoped alongside media management so the promise stays consistent after the click.",
        ],
      ],
      nextHref: "/services/creative-production",
      nextLabel: "Explore Creative & Production",
    },
    close: {
      heading: ["Where does", "growth get stuck?"],
      cta: "Discuss your growth plan",
    },
  },
};

export function isPillarSlug(slug: string): slug is PillarSlug {
  return Object.hasOwn(pillarContent, slug);
}
