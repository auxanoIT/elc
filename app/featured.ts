export const featured = [
  {
    slug: "ist",
    name: "Integrated Solutions Technology",
    headline: "Power planning starts with what needs to stay on.",
    challenge:
      "Most corporate energy and IT websites bury visitors in inverter specs and generic contact forms—causing homeowners replacing a generator and businesses cutting diesel spend to leave without enquiring.",
    choice:
      "We redesigned the product journey around intent triage: three plain-English hero prompts open a 3-step qualifier while a 6-vertical architecture connects solar power and enterprise IT cleanly.",
    execution:
      "Built 38+ structured service pages, a 6-stage interactive delivery stepper (Assess to Support), transparent solar financing rules, and 14 filterable Nigerian deployments showing real kVA and battery specs.",
    outcome:
      "IST now captures monthly electricity spend, backup priorities, and payment preference before the first sales call—turning a passive company brochure into a qualified sizing pipeline.",
    service: "enterprise-websites",
  },
  {
    slug: "itshop",
    name: "ITShop Rentals",
    headline: "A laptop for a day. A roomful for an exam.",
    challenge:
      "Traditional equipment rental sites force event organisers and exam centres to wait days for manual PDF quotes while staff chase spreadsheets, availability, and ID paperwork over email.",
    choice:
      "We replaced manual back-and-forth with a self-serve rental storefront combining instant Naira pricing, live unit stock, adaptive NIN/RC verification, and Paystack checkout without forced sign-up.",
    execution:
      "Engineered dynamic individual (1–9 units, 7-day min) and bulk (10+ units, 2-day min, up to 15% off) pricing rules, a special-spec request flow, checked-return statuses, and a pre-owned store.",
    outcome:
      "Organisers price and book verified batches in minutes, and ITShop’s team receives structured orders with identity records, delivery rules, and deposit gates already prepared.",
    service: "ecommerce-development",
  },
  {
    slug: "auxano",
    name: "Auxano Solutions",
    headline: "One building, several critical systems.",
    challenge:
      "Multi-service ICT websites often dump CCTV, fire alarms, cabling, licensing, and managed IT into flat menus—causing buyers to overlook capabilities and split facility upgrades across five vendors.",
    choice:
      "We anchored the product experience in one visual command view: a 5-slide hero, an interactive 8-hotspot CCTV ecosystem hub, and a guided Business Technology Health Check for cautious managers.",
    execution:
      "Organised 32 technical services into six procurement-ready categories, added five delivery-discipline tabs, 12 industry routes, an 11-item FAQ, and a 7-field consultation scoping brief.",
    outcome:
      "Buyers locate any of 32 ICT or security scopes in two clicks, self-diagnose gaps early, and reach Auxano’s sales team ready to scope full multi-system retainers instead of one-off fixes.",
    service: "enterprise-websites",
  },
  {
    slug: "ideal",
    name: "Ideal Solutions",
    headline: "Inside the data centre, before the first site visit.",
    challenge:
      "Corporate infrastructure sites relying on stock photos and vague “24/7 support” claims fail to reassure remote international IT teams deciding who gets physical access to live server halls.",
    choice:
      "We led with uniformed onsite engineering photography, six buyer-persona pathways, and an isometric data-hall schematic that makes Ideal’s 6-step execution standard visually unmistakable.",
    execution:
      "Structured 7 data-centre pillars, 19 verticals, named OADC, WIOCC, SWB, and Deltatek deployment records, candid non-colocation scope guardrails, and direct phone/WhatsApp intake routes.",
    outcome:
      "Remote teams, OEMs, and procurement leads validate technical capability and scope boundaries before booking a call—filtering mismatched enquiries and speeding up serious site assessments.",
    service: "enterprise-websites",
  },
].map((p) => ({
  ...p,
  concept: false,
  image: "/work/" + p.slug + ".webp",
  credit: "Website design & development",
}));
