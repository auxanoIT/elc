import { cache } from "react";
import { featured } from "./featured";
import { services, pillars } from "./data";
export type Project = {
  slug: string;
  name: string;
  image: string;
  concept: boolean;
  headline: string;
  challenge: string;
  choice: string;
  execution: string;
  outcome: string;
  service: string;
  credit: string;
};
export const projects: Project[] = [
  ...featured,
  {
    slug: "energychain",
    name: "EnergyChain",
    image: "/work/energychain.webp",
    concept: false,
    headline: "Deterministic AI infrastructure for fragmented energy systems.",
    challenge:
      "Most AI energy products connect raw LLM prompts straight to messy inverter and smart-meter feeds—causing unit mismatches, hallucinated runtime math, and unsafe control suggestions.",
    choice:
      "We separated deterministic engineering math from bounded AI reasoning: typed Python contracts normalise every reading first, 18 read-only tools execute calculations, and human approvals gate physical actions.",
    execution:
      "Built a local-first Python SDK paired with EnGraph checkpointed workflows, SQLite time-series and episodic memory, FTS5 document retrieval with page/row provenance, and a 6-provider Model Gateway.",
    outcome:
      "Engineering teams eliminate hallucinated calculations, swap LLM providers without rebuilding connectors, and ship auditable multi-site energy workflows safely from day one.",
    service: "custom-ai-development",
    credit: "Custom AI infrastructure · SDK & product UI",
  },
  {
    slug: "aero",
    name: "Aero Eyewear",
    image: "/0.webp",
    concept: false,
    headline: "The city seen through orange lenses.",
    challenge:
      "Most performance eyewear ads recycle identical running-track clichés, so weekday commuters scroll straight past before the frame silhouette or brand ever registers.",
    choice:
      "We built the creative system around one complementary colour tension: high-saturation cobalt outerwear to stop the feed at a distance, paired with tangerine lenses to reward the second look with zero text clutter.",
    execution:
      "Composed a low-angle portrait with swept braids conveying velocity in a single still, safely framed for 9:16 Reels, 4:5 Meta feeds, and 16:9 web headers from one shoot.",
    outcome:
      "Ready to split-test the lifestyle commute opening against a macro product close-up—holding offer, price, and checkout constant to isolate which hook lowers cost per paid order.",
    service: "ai-video-ads",
    credit: "Art direction · Campaign system & AI photography",
  },
  {
    slug: "sola",
    name: "Sola Skin",
    image: "/1.webp",
    concept: false,
    headline: "A whole afternoon in one frame.",
    challenge:
      "New skincare brands lose shoppers twice: first when unfamiliar bottles blur into crowded social feeds, and again when lush ad clicks land on sterile white product pages that kill buying momentum.",
    choice:
      "We designed one sensory visual language—hard palm shadows, sunlit water caustics, and suspended droplets—framing a coral SPF 50 bottle whose angled cream wordmark stays crisp at mobile thumbnail scale.",
    execution:
      "Carried the exact warm-coral palette, light temperature, and product framing seamlessly from paid social ad creative straight through into the mobile Add to Bag view.",
    outcome:
      "Structured to benchmark the colour-matched sensory funnel directly against a neutral white catalogue packshot—measuring real completed purchases and return rates.",
    service: "creative-campaigns",
    credit: "Campaign direction · Lighting direction & AI photography",
  },
  {
    slug: "velta",
    name: "Velta",
    image: "/work/velta-stage.webp",
    concept: false,
    headline: "Multi-currency money built for families across borders.",
    challenge:
      "Cross-border households juggling naira bills, diaspora remittances, and shared savings face fragmented banking apps, opaque FX spreads, and awkward WhatsApp transfer receipts.",
    choice:
      "We combined NGN, GBP, and USD balances into one calm home view anchored by shared household pots, locked FX quotes, and instant bill-split receipts with zero hidden fees.",
    execution:
      "Designed a 3-step transfer and pot experience with tabular currency alignment, rate-expiry recovery, biometric thresholds above ₦100,000, and offline-safe queuing.",
    outcome:
      "Ready to validate transfer completion rates and repeat household-pot funding against standard single-currency banking flows.",
    service: "mobile-applications",
    credit: "Mobile app · Multi-currency finance & payments",
  },
  {
    slug: "claracare",
    name: "ClaraCare",
    image: "/work/claracare-stage.webp",
    concept: false,
    headline: "Guided telehealth, doorstep labs and verified refills in one flow.",
    challenge:
      "Patients facing routine symptoms or chronic refills delay care when clinics require long queues, confusing HMO steps, and unverified pharmacy sourcing.",
    choice:
      "We built a clinical-calm mobile journey around a 3-step safety-first symptom triage that routes red flags to emergency guidance immediately while linking HMOs, home labs, and refills cleanly.",
    execution:
      "Crafted video-to-audio fallback consultations, doorstep phlebotomist tracking, NAFDAC-referenced refill handovers, and plain-language PDF lab summaries.",
    outcome:
      "Structured to measure triage-to-consult completion time and repeat lab booking retention on mobile cellular connections.",
    service: "mobile-applications",
    credit: "Mobile app · Telehealth & home diagnostics",
  },
  {
    slug: "zurimove",
    name: "ZuriMove",
    image: "/work/zurimove-stage.webp",
    concept: false,
    headline: "Live EV fleet telemetry and 2-minute battery swaps built for daylight.",
    challenge:
      "Urban commuters abandon electric mobility apps when range estimates feel unreliable, swap stations lack live queue status, and basement signals block QR unlocks.",
    choice:
      "We engineered a high-contrast dark interface pairing live swap-hub battery counts, upfront fare caps, cached offline QR unlock tokens, and downloadable corporate VAT receipts.",
    execution:
      "Designed map-to-swap-to-receipt screens with glare-tested volt-lime contrast, stale-GPS indicators, and automatic low-buffer routing toward the nearest charged station.",
    outcome:
      "Built to benchmark QR unlock success inside low-signal garages and commuter repeat pass adoption across urban corridors.",
    service: "mobile-applications",
    credit: "Mobile app · EV mobility & fleet companion",
  },
  {
    slug: "sabicalm",
    name: "SabiCalm",
    image: "/work/sabicalm-stage.webp",
    concept: false,
    headline: "Streak-free audio calm designed for noisy urban commutes.",
    challenge:
      "Conventional wellness apps punish missed days with broken streaks, burn mobile data streaming heavy audio, and crowd quiet moments with noisy notification badges.",
    choice:
      "We replaced gamified guilt with warm terracotta editorial calm, streak-free weekly reflections, quiet-by-default reminders, and Wi-Fi-cached Opus audio packs under 5 MB per session.",
    execution:
      "Crafted a single-hand commute player, offline pack storage controls, gentle three-state check-ins, and instant transcript mode for silent office breaks.",
    outcome:
      "Ready to test 30-day voluntary return rates against aggressive streak-based reminder cohorts.",
    service: "mobile-applications",
    credit: "Mobile app · Audio wellness & offline playback",
  },
  {
    slug: "tovamart",
    name: "TovaMart",
    image: "/work/tovamart-stage.webp",
    concept: false,
    headline: "Scan-and-go checkout with transparent naira-back loyalty.",
    challenge:
      "Shoppers abandon peak-hour supermarket baskets when checkout queues stall, loyalty points feel impossible to calculate, and paper receipts disappear before warranty claims.",
    choice:
      "We designed a live in-aisle scanning basket that shows exact running totals with instant naira-back rewards, manual barcode fallback, and an offline-resilient exit QR pass.",
    execution:
      "Mapped scan, fallback SKU lookup, weight-check attendant prompts, online basket sync, and permanent VAT receipt archives into one cohesive mobile system.",
    outcome:
      "Structured to benchmark express-lane exit time and repeat basket frequency against conventional till checkout.",
    service: "mobile-applications",
    credit: "Mobile app · Scan-and-go retail & loyalty",
  },
  {
    slug: "kestrel-field",
    name: "Kestrel Field",
    image: "/work/kestrel-field-stage.webp",
    concept: false,
    headline: "Offline-first field dispatch and barcode audits with locked proof.",
    challenge:
      "Distributed operations teams lose critical asset records when cloud-only field apps freeze in weak-signal yards, allow unverified stock overrides, or drop photo evidence on sync.",
    choice:
      "We architected a rugged, glove-friendly workflow backed by encrypted local queuing, mandatory seal photos on variance flags, geo-stamped timestamps, and signed supervisor handovers.",
    execution:
      "Designed dispatch route cards, serial barcode verification, idempotent background delta sync, and separated audit trails distinguishing scans from manual overrides.",
    outcome:
      "Ready to validate stock-audit accuracy and sync completion rates across patchy 3G industrial corridors.",
    service: "custom-software",
    credit: "Custom software · Offline-first field operations",
  },
  {
    slug: "ember",
    name: "Ember",
    image: "/work/ember-stage.webp",
    concept: false,
    headline: "Simple daily Bible reading built to keep streaks and church groups alive.",
    challenge:
      "Readers start daily Bible plans enthusiastically but drop off within weeks when logging chapters feels tedious, solo reminders get dismissed, and there is no natural way to encourage friends.",
    choice:
      "We focused the free Android app around one-tap chapter logging, custom reading pace reminders, milestone medals, warm friend and church reading groups with cheers and gentle nudges, and native WhatsApp Status image sharing.",
    execution:
      "Designed a flame-and-parchment Android interface with daily streak tracking, group check-in cards, rate-limited nudges, and on-device 9:16 Status cards for streaks, medals, and the Verse of the Day.",
    outcome:
      "Turns daily devotion into an effortless personal rhythm backed by real community accountability and organic WhatsApp Status sharing.",
    service: "mobile-applications",
    credit: "Android app · Daily Bible reading & groups",
  },
  {
    slug: "lovi",
    name: "Lovi",
    image: "/work/lovi-stage.webp",
    concept: false,
    headline: "Independent AI skincare scanning, fit scoring and daily routines in one app.",
    challenge:
      "Skincare shoppers waste money guessing across thousands of products, conflicting social advice, and dense INCI ingredient lists with no clear way to judge what actually fits their own skin.",
    choice:
      "We structured the iOS and Android experience around a personal SkinID quiz and face scan, brand-independent product fit scores referencing ECHA, FDA, TGA, and CIR data, and calm Morning and Evening routine tracking.",
    execution:
      "Paired dotted facial mapping across 11+ visible skin characteristics with instant percentage fit scores, ingredient safety flags (including sensitive skin and pregnancy), Jan–Dec progress timelines, and a 24/7 AI skincare assistant.",
    outcome:
      "Helps consumers move from overwhelming trial-and-error purchasing to unbiased, personalised skincare decisions with a clear non-medical wellness boundary.",
    service: "mobile-applications",
    credit: "iOS & Android app · AI skincare scanner & routines",
  },
  {
    slug: "sevora-serum",
    name: "Sévora Botanical Serum",
    image: "/reel/0.webp",
    concept: false,
    headline: "Tactile botanical macro lighting turning a serum launch into sensory proof.",
    challenge:
      "Skincare buyers scroll past flat packshots because sterile white product ads fail to communicate hydration texture, glass quality, or botanical craft.",
    choice:
      "Directed a macro AI video commercial bathed in deep forest green, suspended water droplets, drifting foliage shadows, and a single brushed-gold rim glint.",
    execution:
      "Crafted slow-push bottle choreography holding clean label legibility from the opening frame straight into a multi-ratio launch sequence.",
    outcome:
      "Positions a new skincare bottle with studio-grade sensory polish without booking a full physical liquid-table shoot.",
    service: "ai-video-ads",
    credit: "AI video advertising · Skincare commercial film",
  },
  {
    slug: "apex-ev-coupe",
    name: "Electric Motion Coupe",
    image: "/reel/1.webp",
    concept: false,
    headline: "Liquid-silver automotive lighting engineered to stop a muted launch feed.",
    challenge:
      "Traditional automotive spot production demands weeks of track permits, camera cars, and heavy post-production before a single test hook ships.",
    choice:
      "Produced an obsidian-studio AI commercial tracing brushed aluminium bodywork into an illuminated matrix LED headlight sweep.",
    execution:
      "Choreographed low-key rim reflections and crisp specular curves across a high-contrast 16:9 master cut ready for launch headers and paid social.",
    outcome:
      "Delivers flagship automotive drama fast enough to test distinct opening reveals before committing full media budgets.",
    service: "ai-video-ads",
    credit: "AI video advertising · Automotive launch spot",
  },
  {
    slug: "auren-ai-spot",
    name: "Auren AI Assistant",
    image: "/reel/2.webp",
    concept: false,
    headline: "Making conversational AI booking tangible inside one daylight frame.",
    challenge:
      "Abstract software dashboards and glowing brain graphics confuse business owners trying to picture how an AI assistant actually handles customer enquiries.",
    choice:
      "Framed a floating titanium smartphone in warm studio daylight demonstrating a real, plain-English consultation booking message sequence.",
    execution:
      "Built calm motion pacing that isolates readable chat bubbles, clean indigo accents, and subtle natural shadows without distracting effects.",
    outcome:
      "Translates complex AI automation into an instant, approachable workflow story prospective clients grasp in seconds.",
    service: "ai-video-ads",
    credit: "AI video advertising · AI product commercial",
  },
  {
    slug: "novera-card",
    name: "Novera Mobile Finance",
    image: "/reel/3.webp",
    concept: false,
    headline: "Brushed-metal confidence turning mobile banking into a tactile hero moment.",
    challenge:
      "Fintech video ads often blend together with generic app-walkthrough recordings that lack physical prestige or immediate trust cues.",
    choice:
      "Paired a sunlit floating titanium handset with a deep-navy card reveal, crisp embossed metallic textures, and high-contrast balance typography.",
    execution:
      "Directed tight macro glides across card details and dark wealth controls designed to hold attention on mute across launch placements.",
    outcome:
      "Elevates digital-only banking screens into a tangible, flagship consumer product story ready for paid acquisition.",
    service: "ai-video-ads",
    credit: "AI video advertising · Fintech product film",
  },
  {
    slug: "velora-energy",
    name: "Velora Energy",
    image: "/reel/4.webp",
    concept: false,
    headline: "Framing utility-scale solar clarity inside a clean floating browser reveal.",
    challenge:
      "Energy and infrastructure websites struggle to communicate both engineering scale and modern brand credibility inside a single launch visual.",
    choice:
      "Combined a crisp ivory floating browser mockup with sunlit aerial solar-farm rows and high-contrast editorial serif typography.",
    execution:
      "Synced gentle camera drift with warm golden-hour solar geometry and lime action accents to anchor immediate sector recognition.",
    outcome:
      "Bridges digital web presence and real physical energy assets in one cohesive corporate launch spot.",
    service: "ai-video-ads",
    credit: "AI video advertising · Energy platform launch film",
  },
  {
    slug: "couture-silk",
    name: "Couture Motion Film",
    image: "/reel/5.webp",
    concept: false,
    headline: "Slow-motion terracotta silk turning editorial fashion into unmistakable thumb-stop.",
    challenge:
      "Crowded social fashion feeds blur flat studio lookbooks together before shoppers notice fabric movement, tone, or brand poise.",
    choice:
      "Directed sunlit sandstone arches framing slow-motion sheer burnt-sienna silk sweeping effortlessly across close editorial portraiture.",
    execution:
      "Balanced warm architectural shadows, crisp skin detail, and flowing drapery velocity to earn visual pause with zero overlaid text clutter.",
    outcome:
      "Delivers luxury campaign film texture adaptable across hero banners, vertical Reels, and seasonal launch cuts.",
    service: "ai-video-ads",
    credit: "AI video advertising · Fashion editorial film",
  },
  {
    slug: "studio-ai-trio",
    name: "Studio AI Trio Reel",
    image: "/reel/6.webp",
    concept: false,
    headline: "Three rotating flagship handsets showing one studio’s multi-industry breadth.",
    challenge:
      "Multi-discipline digital agencies struggle to explain AI, fintech, and commerce capabilities quickly without dumping visitors into text-heavy slide decks.",
    choice:
      "Choreographed three rotating obsidian smartphones anchored by a luminous electric-blue AI core flanked by dark banking and luxury commerce screens.",
    execution:
      "Maintained symmetrical lighting, controlled studio reflections, and crisp silhouette separation across a high-impact looping hero reel.",
    outcome:
      "Serves as an instant visual proof point across services pages, sales decks, and executive showcase intros.",
    service: "ai-video-ads",
    credit: "AI video advertising · Multi-product studio reel",
  },
  {
    slug: "connected-apps-film",
    name: "Connected Apps Trio",
    image: "/work/connected-apps-film.webp",
    concept: false,
    headline: "Uniting analytics, property and scheduling inside one floating product choreography.",
    challenge:
      "Businesses scaling across multiple workflows often buy disconnected tools, making it hard to visualise one unified mobile ecosystem.",
    choice:
      "Staged three floating smartphones in obsidian space linking real-time revenue dashboards, luxury real-estate discovery, and booking calendars.",
    execution:
      "Tied all three screens together with disciplined signal-orange highlights, balanced tilt angles, and smooth depth-of-field parallax.",
    outcome:
      "Turns complex multi-module digital ecosystems into a clear, executive-ready commercial reveal.",
    service: "ai-video-ads",
    credit: "AI video advertising · Connected mobile showcase",
  },
  {
    slug: "architectural-platform-film",
    name: "Architectural Platform Spot",
    image: "/work/architectural-platform-film.webp",
    concept: false,
    headline: "Sweeping studio hardware cinema elevating an architectural web platform launch.",
    challenge:
      "Static laptop screenshots rarely capture the poise and spatial ambition of high-value real estate and enterprise web platforms.",
    choice:
      "Directed a controlled camera glide around an obsidian-lit aluminium laptop unveiling a sunlit modern architectural residence homepage.",
    execution:
      "Crafted crisp screen luminance contrast against deep charcoal negative space so every sweep guides attention straight onto the platform.",
    outcome:
      "Transforms website launch announcements into polished commercial hero media built for landing pages and investor outreach.",
    service: "ai-video-ads",
    credit: "AI video advertising · Web platform reveal film",
  },
  {
    slug: "ist-solar-video",
    name: "IST — AI Solar Video Campaign",
    image: "/work/ist-solar-video.webp",
    concept: false,
    headline: "From everyday power outages to “Go Solar. Spread the Cost.” in 16:9 and 9:16.",
    challenge:
      "Integrated Solutions Technology needed a fast, relatable solar advert introducing end-to-end installation, ongoing support, and instalment financing across both widescreen and mobile feeds.",
    choice:
      "Developed a story moving from the frustration of sudden blackouts to the calm confidence of a properly sized solar solution — produced with Google Flow, ElevenLabs, and CapCut.",
    execution:
      "Directed character continuity, darkened outage shadows, reframed a salon shot to remove an unintended duplicate customer, refined equipment proportions, synced voice-over and music, and reframed a dedicated 9:16 mobile version scene by scene.",
    outcome:
      "Delivered horizontal and vertical campaign masters explaining IST’s solar service and instalment financing clearly with a direct website call to action.",
    service: "ai-video-ads",
    credit: "AI video advertising · Horizontal & vertical solar campaign",
  },
];
export type PostFaq = {
  question: string;
  answer: string;
};
export type BodySpan = {
  _type?: "span";
  _key?: string;
  text: string;
  marks?: string[];
};
export type BodyMarkDef = {
  _key: string;
  _type: string;
  href?: string;
  openInNewTab?: boolean;
};
export type BodyTextBlock = {
  _type: "block";
  _key?: string;
  style?: "normal" | "h2" | "h3" | "blockquote" | string;
  listItem?: "bullet" | "number";
  level?: number;
  children?: BodySpan[];
  markDefs?: BodyMarkDef[];
};
export type BodyImageBlock = {
  _type: "image";
  _key?: string;
  url?: string;
  alt?: string;
  caption?: string;
  layout?: "standard" | "wide";
  width?: number;
  height?: number;
};
export type BodyCalloutBlock = {
  _type: "callout";
  _key?: string;
  label?: string;
  text?: string;
};
export type BodyBlock = BodyTextBlock | BodyImageBlock | BodyCalloutBlock;

export function extractBodyHeadings(
  body?: BodyBlock[],
): { id: string; text: string }[] {
  if (!Array.isArray(body)) return [];
  const headings: { id: string; text: string }[] = [];
  for (const block of body) {
    if (block?._type === "block" && block.style === "h2") {
      const text = (block.children || [])
        .map((c) => (typeof c?.text === "string" ? c.text : ""))
        .join("")
        .trim();
      if (text) {
        headings.push({ id: `section-${headings.length + 1}`, text });
      }
    }
  }
  return headings;
}

export function extractBodyPlainText(body?: BodyBlock[]): string {
  if (!Array.isArray(body)) return "";
  const parts: string[] = [];
  for (const block of body) {
    if (block?._type === "block" && Array.isArray(block.children)) {
      const text = block.children
        .map((c) => (typeof c?.text === "string" ? c.text : ""))
        .join("")
        .trim();
      if (text) parts.push(text);
    } else if (block?._type === "callout" && typeof block.text === "string") {
      if (block.label) parts.push(block.label);
      parts.push(block.text);
    }
  }
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

export function extractBodyImages(body?: BodyBlock[]): string[] {
  if (!Array.isArray(body)) return [];
  return body
    .filter(
      (b): b is BodyImageBlock & { url: string } =>
        b?._type === "image" && typeof b.url === "string" && b.url.length > 0,
    )
    .map((b) => b.url);
}

export type Post = {
  slug: string;
  title: string;
  intro: string;
  body?: BodyBlock[];
  sections: { heading: string; body: string }[];
  service: string;
  clusterRole?: "pillar" | "cluster";
  pillarPostSlug?: string;
  relatedSlugs?: string[];
  coverImage?: { url: string; alt?: string };
  keyTakeaways?: string[];
  faqs?: PostFaq[];
  author?: string;
  publishedAt?: string;
  readTime?: string;
  featured?: boolean;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    targetKeyword?: string;
  };
};
export const posts: Post[] = [];
export function topic(p: Post) {
  return pillars[services.find((s) => s.slug === p.service)!.i];
}
export function clusterSummary(allPosts: Post[], pillarIndex: number) {
  const pillar = pillars[pillarIndex];
  const group = allPosts.filter((p) => topic(p).i === pillarIndex);
  const pillarGuide =
    group.find((p) => p.clusterRole === "pillar") || group[0] || null;
  const clusterPosts = pillarGuide
    ? group.filter((p) => p.slug !== pillarGuide.slug)
    : group;
  return { pillar, pillarGuide, clusterPosts, total: group.length };
}
export const articles = cache(async () => {
  const id =
    process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset =
    process.env.SANITY_DATASET ||
    process.env.NEXT_PUBLIC_SANITY_DATASET ||
    "production";
  if (!id || !/^[a-z0-9]+$/.test(id) || !/^[\w-]+$/.test(dataset)) return posts;
  try {
    const q =
      '*[_type=="agencyPost" && defined(slug.current)]|order(clusterRole desc,_updatedAt desc){"slug":slug.current,title,intro,service,clusterRole,"pillarPostSlug":pillarPost->slug.current,"relatedSlugs":relatedPosts[]->slug.current,"coverImage":coverImage{"url":asset->url,alt},keyTakeaways,body[]{...,_type=="image"=>{_key,_type,alt,caption,layout,"url":asset->url,"width":asset->metadata.dimensions.width,"height":asset->metadata.dimensions.height}},sections[]{heading,body},faqs[]{question,answer},author,publishedAt,readTime,featured,seo{metaTitle,metaDescription,targetKeyword}}';
    const r = await fetch(
      "https://" +
        id +
        ".api.sanity.io/v2025-02-19/data/query/" +
        dataset +
        "?perspective=published&query=" +
        encodeURIComponent(q),
      { next: { revalidate: 1800 }, signal: AbortSignal.timeout(5000) },
    );
    if (!r.ok) throw Error();
    const validPosts: Post[] = [];
    for (const p of (await r.json()).result as Post[]) {
      const validBody = Array.isArray(p?.body) && p.body.length > 0;
      const validSections =
        Array.isArray(p?.sections) &&
        p.sections.length > 0 &&
        p.sections.every(
          (s) => typeof s?.heading === "string" && typeof s.body === "string",
        );
      if (
        p &&
        typeof p.slug === "string" &&
        /^[a-z0-9-]+$/.test(p.slug) &&
        services.some((s) => s.slug === p.service) &&
        typeof p.title === "string" &&
        typeof p.intro === "string" &&
        (validBody || validSections)
      ) {
        validPosts.push({
          ...p,
          body: validBody ? p.body : undefined,
          sections: validSections ? p.sections : [],
          clusterRole: p.clusterRole === "pillar" ? "pillar" : "cluster",
          faqs: Array.isArray(p.faqs)
            ? p.faqs.filter(
                (f) =>
                  typeof f?.question === "string" &&
                  typeof f?.answer === "string",
              )
            : undefined,
          keyTakeaways: Array.isArray(p.keyTakeaways)
            ? p.keyTakeaways.filter((k) => typeof k === "string")
            : undefined,
          relatedSlugs: Array.isArray(p.relatedSlugs)
            ? p.relatedSlugs.filter((s) => typeof s === "string")
            : undefined,
          coverImage:
            p.coverImage && typeof p.coverImage.url === "string"
              ? p.coverImage
              : undefined,
        });
      }
    }
    return validPosts.length > 0 ? validPosts : posts;
  } catch {
    console.warn("Sanity unavailable. Serving bundled articles.");
    return posts;
  }
});
