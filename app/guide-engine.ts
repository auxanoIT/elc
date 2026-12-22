export type Entry = {
  title: string;
  href: string;
  summary: string;
  kind: string;
  keywords?: string;
  answer?: string;
  related?: string;
  external?: boolean;
  actionLabel?: string;
  priority?: number;
};

export type GuideSearchResult = {
  matches: Entry[];
  answer: string | null;
  intent: string | null;
  primaryAction: Entry | null;
};

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "how",
  "does",
  "do",
  "did",
  "can",
  "could",
  "would",
  "should",
  "you",
  "your",
  "my",
  "we",
  "our",
  "us",
  "me",
  "i",
  "want",
  "need",
  "more",
  "to",
  "of",
  "in",
  "on",
  "at",
  "by",
  "for",
  "and",
  "or",
  "with",
  "help",
  "what",
  "where",
  "when",
  "who",
  "which",
  "show",
  "find",
  "take",
  "go",
  "open",
  "see",
  "view",
  "are",
  "is",
  "am",
  "be",
  "been",
  "about",
  "get",
  "make",
  "build",
  "please",
  "tell",
  "have",
  "has",
  "some",
  "any",
  "like",
  "this",
  "that",
  "from",
  "into",
  "much",
  "does",
]);

const ROUTE_ALIASES: Record<string, string> = {
  // Core & Contact
  "https://wa.me/2348160799990":
    "whatsapp watsapp chat message dm text quick talk 2348160799990 08160799990 8160799990 contact",
  "tel:+2348160799990":
    "call phone telephone number dial ring hotline talk speak mobile 2348160799990 08160799990 8160799990 contact",
  contact:
    "pricing prices price cost quote budget estimate rate fee hire start project brief enquiry inquiry email contact book consultation meeting call talk",
  services: "services solutions capabilities offerings disciplines what you do all services",
  work: "work portfolio case studies projects examples clients samples showcase past work",
  blog: "blog insights articles guides resources reading knowledge posts news",
  about:
    "about agency studio company nobizara story nigeria lagos mission values team leadership who are you",
  "ab-leadership-heading":
    "team leadership people staff experts engineers designers producers managers founder members",
  "ab-believe-heading": "believe values principles culture philosophy standards",
  approach: "approach process method workflow steps discover define design develop launch evolve",
  industries: "industries sectors verticals markets clients businesses",
  "why-nobizara": "why nobizara benefits advantages difference choose",

  // Pillars
  "creative-production":
    "creative production film video ads commercials motion graphics brand storytelling campaigns studio",
  "artificial-intelligence":
    "artificial intelligence ai custom llm rag automation agents integrations consulting machine learning",
  "digital-technology":
    "digital technology web website software ecommerce app mobile ui ux figma engineering platform",
  "marketing-growth":
    "marketing growth ads seo geo lead generation conversion cro paid search social campaigns performance",

  // 20 Sub-services
  "ai-video-ads":
    "ai video ads advertising commercials reels tiktok youtube meta short vertical promo generated video",
  "commercial-video-production":
    "commercial video production shoot filming camera launch film product demo interview documentary",
  "motion-graphics":
    "motion graphics animation animated explainer 3d 2d visual loop logo animation ui animation",
  "brand-storytelling":
    "brand storytelling narrative identity positioning voice messaging copywriting founder story",
  "creative-campaigns":
    "creative campaigns launch campaign concept art direction billboard outdoor integrated campaign",
  "custom-ai-development":
    "custom ai development llm rag gpt chatgpt private ai knowledge base document search assistant model",
  "ai-agents":
    "ai agents agent chatbot bot assistant whatsapp bot support bot automated replies booking assistant",
  "ai-automation":
    "ai automation business automate workflows routing crm zapier n8n operations repetitive tasks",
  "ai-integrations":
    "ai integrations api connect erp crm slack database existing systems internal tools",
  "ai-consulting":
    "ai consulting strategy workshop audit roadmap readiness advisory feasibility scorecard",
  "enterprise-websites":
    "enterprise websites website web site web design redesign corporate website landing page nextjs cms",
  "ecommerce-development":
    "ecommerce e-commerce shop online store checkout paystack storefront shopping cart products retail",
  "custom-software":
    "custom software internal tool portal dashboard erp web app spreadsheet replacement workflow platform",
  "mobile-applications":
    "mobile applications mobile app app development ios android react native flutter phone app",
  "ui-ux-design":
    "ui ux design product design interface prototype figma wireframe usability research design system",
  "google-ads-management":
    "google ads ppc paid search sem search ads adwords campaigns",
  "meta-ads-management":
    "meta ads social media advertising facebook instagram tiktok linkedin paid social ads",
  seo: "seo geo search engine optimisation optimization ranking organic google search ai search citations",
  "lead-generation":
    "lead generation leads customers prospects nurture enquiries pipeline funnel b2b",
  "conversion-optimisation":
    "conversion optimisation optimization cro ab testing landing page audit funnel checkout dropoff",

  // 25 Case Studies
  ist: "integrated solutions technology ist solar energy inverter power backup nigeria corporate website",
  itshop: "itshop rentit rental laptops computers equipment rent exam event hardware paystack preowned",
  auxano: "auxano ict elv cctv security fire alarm cabling networking facility corporate website",
  ideal: "ideal solutions data centre center server hall infrastructure rack colocation engineering",
  energychain:
    "energychain energy solar battery python sdk ai infrastructure engraph custom ai sqlite",
  aero: "aero eyewear sunglasses glasses fashion cobalt orange campaign photography video",
  sola: "sola skin skincare spf sunscreen beauty campaign creative ecommerce",
  velta: "velta fintech banking finance wallet card money mobile app",
  claracare: "claracare health healthcare clinic doctor patient booking medical mobile app",
  zurimove: "zurimove transport mobility ride logistics travel delivery mobile app",
  sabicalm: "sabicalm wellness mental health sleep meditation calm mindfulness mobile app",
  tovamart: "tovamart grocery retail shopping ecommerce delivery marketplace mobile app",
  "kestrel-field": "kestrel field operations offline inspection technician software platform",
  ember:
    "ember bible scripture devotion reading streak church christian medals whatsapp status daily habit android app",
  lovi: "lovi skincare beauty ai face scan routine cosmetic camera mobile app",
  "sevora-serum": "sevora botanical serum skincare beauty commercial ai video ad",
  "apex-ev-coupe": "apex electric motion coupe car automotive ev commercial ai video ad",
  "auren-ai-spot": "auren ai assistant product spot commercial video ad",
  "novera-card": "novera mobile finance fintech card banking commercial ai video ad",
  "velora-energy": "velora energy solar clean power commercial ai video ad",
  "couture-silk": "couture silk fashion runway film editorial ai video ad",
  "studio-ai-trio": "studio ai trio reel showreel montage video ad",
  "connected-apps-film": "connected apps trio mobile showcase film video ad",
  "architectural-platform-film": "architectural platform spot enterprise website film video ad",
  "ist-solar-video":
    "ist solar video campaign ai solar advert vertical horizontal promotional video integrated solutions",
};

const SYNONYMS: string[][] = [
  ["website", "web", "site", "webpage", "redesign", "nextjs", "landing"],
  ["app", "application", "mobile", "ios", "android", "phone"],
  ["whatsapp", "watsapp", "wa", "chat", "message", "dm"],
  ["call", "phone", "telephone", "dial", "ring", "number", "hotline"],
  ["price", "pricing", "cost", "budget", "quote", "estimate", "rate", "fee", "hire"],
  ["ai", "artificial", "intelligence", "llm", "gpt", "chatgpt", "rag"],
  ["chatbot", "bot", "agent", "assistant", "whatsapp"],
  ["video", "film", "ad", "ads", "advert", "commercial", "reel", "reels"],
  ["solar", "energy", "inverter", "power", "battery"],
  ["ecommerce", "shop", "store", "checkout", "paystack", "retail"],
  ["seo", "geo", "ranking", "organic", "search"],
  ["lead", "leads", "enquiry", "enquiries", "pipeline", "prospect"],
  ["design", "ui", "ux", "figma", "prototype", "interface"],
  ["work", "portfolio", "project", "projects", "showcase", "case"],
  ["team", "people", "staff", "leadership", "founder", "developers", "engineers"],
  ["security", "cybersecurity", "cyber", "cctv", "safety"],
  ["bible", "scripture", "devotion", "church", "christian", "ember"],
  ["location", "where", "office", "address", "lagos", "nigeria", "based"],
  ["automation", "automate", "workflow", "workflows", "crm"],
  ["laptop", "laptops", "rent", "rental", "rentals", "hardware"],
];

const SYNONYM_MAP = new Map<string, Set<string>>();
for (const group of SYNONYMS) {
  for (const term of group) {
    let set = SYNONYM_MAP.get(term);
    if (!set) {
      set = new Set();
      SYNONYM_MAP.set(term, set);
    }
    for (const peer of group) {
      if (peer !== term) set.add(peer);
    }
  }
}

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/e-commerce/g, "ecommerce")
    .replace(/ui\/ux/g, "ui ux")
    .replace(/ai-/g, "ai ")
    .replace(/\+234/g, " 234")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const PRICING_WORDS = new Set([
  "price",
  "pricing",
  "cost",
  "costing",
  "costs",
  "budget",
  "quote",
  "quotes",
  "estimate",
  "rate",
  "rates",
  "fee",
  "fees",
  "hire",
  "charge",
  "charges",
]);

function stem(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith("ies") && word.length > 4) return word.slice(0, -3) + "y";
  if (word.endsWith("ing") && word.length > 5) return word.slice(0, -3);
  if (word.endsWith("ed") && word.length > 4) return word.slice(0, -2);
  if (word.endsWith("es") && word.length > 4 && /(ch|sh|x|s|z)es$/.test(word))
    return word.slice(0, -2);
  if (word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

function levenshtein(a: string, b: string, maxDist: number): number {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  let prev = new Array<number>(lb + 1);
  let curr = new Array<number>(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;

  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[lb];
}

function isFuzzyMatch(word: string, token: string): boolean {
  if (word.length < 4 || token.length < 4) return false;
  if (Math.abs(word.length - token.length) > 2) return false;
  const maxDist = Math.max(word.length, token.length) >= 7 ? 2 : 1;
  return levenshtein(word, token, maxDist) <= maxDist;
}

function aliasKey(href: string): string {
  if (href.startsWith("https://wa.me/") || href.startsWith("tel:")) return href;
  const hashIdx = href.indexOf("#");
  if (hashIdx >= 0) return href.slice(hashIdx + 1);
  const seg = href.split("?")[0].split("/").filter(Boolean).pop();
  return seg || href;
}

function detectIntent(
  normQuery: string,
  tokens: string[],
  teamNames: Set<string>,
): string | null {
  const compactDigits = normQuery.replace(/\s+/g, "");
  const hasAny = (list: string[]) =>
    list.some((p) =>
      p.includes(" ")
        ? normQuery.includes(p)
        : tokens.some(
            (t) =>
              t === p ||
              stem(t) === stem(p) ||
              (t.length >= 5 && isFuzzyMatch(t, p)),
          ),
    );

  if (
    hasAny([
      "whatsapp",
      "watsapp",
      "wa me",
      "chat on whatsapp",
      "message you",
      "send whatsapp",
      "dm",
    ])
  ) {
    return "whatsapp";
  }

  if (
    compactDigits.includes("2348160799990") ||
    compactDigits.includes("08160799990") ||
    compactDigits.includes("8160799990") ||
    hasAny([
      "call",
      "phone",
      "telephone",
      "number",
      "dial",
      "ring",
      "hotline",
      "speak to",
    ])
  ) {
    return "call";
  }

  if (
    hasAny([
      "how much",
      "price",
      "pricing",
      "cost",
      "budget",
      "quote",
      "estimate",
      "rate",
      "fee",
      "hire",
    ])
  ) {
    return "pricing";
  }

  if (
    hasAny([
      "where are you",
      "location",
      "based",
      "office",
      "address",
      "lagos",
      "nigeria",
      "country",
    ])
  ) {
    return "location";
  }

  if (
    hasAny([
      "team",
      "leadership",
      "who works",
      "people",
      "staff",
      "founder",
      "members",
    ]) ||
    tokens.some((t) => teamNames.has(t))
  ) {
    return "team";
  }

  if (
    hasAny([
      "portfolio",
      "case study",
      "case studies",
      "examples",
      "past work",
      "clients",
      "samples",
    ])
  ) {
    return "portfolio";
  }

  return null;
}

export function searchGuide(
  entries: Entry[],
  rawInput: string,
): GuideSearchResult {
  const normQuery = normalize(rawInput);
  if (!normQuery) {
    return { matches: [], answer: null, intent: null, primaryAction: null };
  }

  const allTokens = normQuery.split(" ").filter(Boolean);
  const queryTokens = allTokens.filter(
    (w) => w.length > 1 && !STOP_WORDS.has(w),
  );
  const effectiveTokens =
    queryTokens.length > 0 ? queryTokens : allTokens.filter((w) => w.length > 0);
  const stemmedQueryTokens = effectiveTokens.map(stem);

  // Extract team first/last names dynamically for intent detection
  const teamNames = new Set<string>();
  for (const e of entries) {
    if (e.kind === "Team") {
      const namePart = e.title.split("—")[0] || e.title;
      for (const tok of normalize(namePart).split(" ")) {
        if (tok.length >= 3) teamNames.add(tok);
      }
    }
  }

  const intent = detectIntent(normQuery, allTokens, teamNames);

  // Pre-expand synonyms per query token
  const tokenSynonyms = effectiveTokens.map((w) => {
    const syms = new Set<string>();
    const s = stem(w);
    const direct = SYNONYM_MAP.get(w) || SYNONYM_MAP.get(s);
    if (direct) {
      for (const peer of direct) syms.add(peer);
    }
    return syms;
  });

  const scored = entries.map((e) => {
    const normTitle = normalize(e.title);
    const normTitleTokens = normTitle.split(" ").filter(Boolean);
    const normTitleStems = normTitleTokens.map(stem);
    const normKind = normalize(e.kind);
    const key = aliasKey(e.href);
    const normAliases = normalize(
      (ROUTE_ALIASES[e.href] || "") + " " + (ROUTE_ALIASES[key] || ""),
    );
    const aliasTokens = normAliases.split(" ").filter(Boolean);
    const aliasStems = aliasTokens.map(stem);
    const normKeywords = normalize(e.keywords || "");
    const kwTokens = normKeywords.split(" ").filter(Boolean);
    const kwStems = kwTokens.map(stem);
    const normSummary = normalize(e.summary);
    const summaryTokens = normSummary.split(" ").filter(Boolean);
    const summaryStems = summaryTokens.map(stem);

    let score = 0;
    let matchedCount = 0;

    const isContactEntry = e.kind === "Contact";

    // Exact or phrase matches on title
    if (normTitle === normQuery) score += 80;
    else if (normQuery.length >= 3 && normTitle.includes(normQuery)) score += 34;
    else if (normQuery.length >= 4 && normAliases.includes(normQuery)) score += 22;

    // Exact phone match boost
    const compactQuery = normQuery.replace(/\s+/g, "");
    if (
      (compactQuery.includes("2348160799990") ||
        compactQuery.includes("08160799990") ||
        compactQuery.includes("8160799990")) &&
      (e.href.includes("2348160799990") || e.title.includes("816 079 9990"))
    ) {
      score += 65;
    }

    for (let i = 0; i < effectiveTokens.length; i++) {
      const w = effectiveTokens[i];
      const sw = stemmedQueryTokens[i];
      const syms = tokenSynonyms[i];
      // Prevent pricing words like "cost" from inflating unrelated blog titles ("costing you customers")
      if (intent === "pricing" && !isContactEntry && (PRICING_WORDS.has(w) || PRICING_WORDS.has(sw))) {
        continue;
      }
      let tokScore = 0;

      // Title match
      if (normTitleTokens.includes(w) || normTitleStems.includes(sw)) {
        tokScore = Math.max(tokScore, 18);
      } else if (
        w.length >= 3 &&
        normTitleTokens.some((t) => t.startsWith(w) || (sw.length >= 3 && stem(t).startsWith(sw)))
      ) {
        tokScore = Math.max(tokScore, 14);
      } else if (normTitleTokens.some((t) => isFuzzyMatch(w, t))) {
        tokScore = Math.max(tokScore, 12);
      }

      // Alias match
      if (aliasTokens.includes(w) || aliasStems.includes(sw)) {
        tokScore = Math.max(tokScore, 13);
      } else if (aliasTokens.some((t) => isFuzzyMatch(w, t))) {
        tokScore = Math.max(tokScore, 10);
      }

      // Kind match
      if (normKind === w || stem(normKind) === sw) {
        tokScore = Math.max(tokScore, 7);
      }

      // Keyword match
      if (kwTokens.includes(w) || kwStems.includes(sw)) {
        tokScore = Math.max(tokScore, 7);
      } else if (kwTokens.some((t) => isFuzzyMatch(w, t))) {
        tokScore = Math.max(tokScore, 5);
      }

      // Summary match
      if (summaryTokens.includes(w) || summaryStems.includes(sw)) {
        tokScore = Math.max(tokScore, 4);
      } else if (
        w.length >= 4 &&
        summaryTokens.some((t) => t.startsWith(w))
      ) {
        tokScore = Math.max(tokScore, 3);
      }

      // Synonym match (lower than direct match so literal hits always win)
      if (tokScore === 0 && syms.size > 0) {
        for (const peer of syms) {
          const sp = stem(peer);
          if (normTitleTokens.includes(peer) || normTitleStems.includes(sp)) {
            tokScore = Math.max(tokScore, 10);
            break;
          }
          if (aliasTokens.includes(peer) || aliasStems.includes(sp)) {
            tokScore = Math.max(tokScore, 8);
            break;
          }
          if (kwTokens.includes(peer) || kwStems.includes(sp)) {
            tokScore = Math.max(tokScore, 4);
          }
        }
      }

      if (tokScore > 0) {
        matchedCount++;
        score += tokScore;
      }
    }

    // Coverage bonus when multiple query terms match the same entry
    if (effectiveTokens.length > 1 && matchedCount > 1) {
      score += Math.round((matchedCount / effectiveTokens.length) * 18);
      if (matchedCount === effectiveTokens.length) score += 10;
    }

    // Intent-specific routing boosts
    if (intent === "whatsapp") {
      if (e.href === "https://wa.me/2348160799990") score += 140;
      else if (e.href === "tel:+2348160799990") score += 90;
      else if (e.href === "/contact") score += 70;
    } else if (intent === "call") {
      if (e.href === "tel:+2348160799990") score += 140;
      else if (e.href === "https://wa.me/2348160799990") score += 90;
      else if (e.href === "/contact") score += 70;
    } else if (intent === "pricing") {
      if (e.href === "/contact") score += 55;
      else if (e.href === "https://wa.me/2348160799990") score += 35;
      else if ((e.kind === "Service" || e.kind === "Pillar") && matchedCount > 0) score += 26;
      else if (e.kind === "Insight") score = Math.round(score * 0.45);
    } else if (intent === "location") {
      if (e.href === "/about") score += 45;
      else if (e.href === "/contact") score += 28;
    } else if (intent === "team") {
      if (e.kind === "Team" && matchedCount > 0) score += 28;
      else if (e.href === "/about#ab-leadership-heading") score += 22;
      else if (e.href === "/about") score += 14;
    } else if (intent === "portfolio") {
      if (e.href === "/work") score += 38;
      else if (e.kind === "Case study" && matchedCount > 0) score += 14;
    }

    // Subtle tie-breaker priority only for matching items
    if (score > 0 && e.priority) {
      score += e.priority * 0.25;
    }

    return { e, score };
  });

  const sorted = scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const seen = new Set<string>();
  const matches: Entry[] = [];
  for (const item of sorted) {
    const dedupeKey =
      item.e.kind === "Team"
        ? item.e.href + "::" + item.e.title
        : item.e.href;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    matches.push(item.e);
    if (matches.length >= 6) break;
  }

  // Ensure Start a project is always present for pricing queries
  if (intent === "pricing" && !matches.some((m) => m.href === "/contact")) {
    const contactEntry = entries.find((e) => e.href === "/contact");
    if (contactEntry) {
      if (matches.length >= 6) matches.pop();
      matches.splice(Math.min(1, matches.length), 0, contactEntry);
    }
  }

  let primaryAction = matches[0] || null;
  let answer: string | null = null;

  if (intent === "whatsapp") {
    answer =
      "Message Nobizara directly on WhatsApp at +234 816 079 9990 for quick questions, project briefs, or instant quotes.";
  } else if (intent === "call") {
    answer =
      "You can call or message Nobizara on +234 816 079 9990 (Nigeria · WAT). Tap below to dial or open WhatsApp.";
  } else if (intent === "pricing") {
    const contactHit = matches.find((m) => m.href === "/contact");
    if (contactHit) primaryAction = contactHit;
    const serviceHit = matches.find(
      (m) => m.kind === "Service" || m.kind === "Pillar",
    );
    answer = serviceHit
      ? `Pricing for ${serviceHit.title} is scoped around your goals, complexity, and timeline. Share a quick brief or message us on WhatsApp for a tailored quote.`
      : "Every project is scoped around your goals, features, and timeline. Share your requirements through our project brief or message us on WhatsApp for a tailored estimate.";
  } else if (intent === "location") {
    answer =
      "Nobizara is based in Nigeria (WAT) and partners with ambitious businesses across Nigeria and internationally.";
  } else if (primaryAction) {
    answer = primaryAction.answer || primaryAction.summary;
  }

  return {
    matches,
    answer,
    intent,
    primaryAction,
  };
}
