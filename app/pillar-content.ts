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

export type PillarConfig = {
  slug: PillarSlug;
  brief: string;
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
