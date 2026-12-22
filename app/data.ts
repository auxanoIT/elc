import { sectors } from "./sectors";
export const pillars = [
  [
    "creative-production",
    "Creative & Production",
    "Give people a reason to stop scrolling.",
    "We take an idea from the first script to a family of films, ads and motion assets. Each version has a job, from introducing a brand to earning a sale.",
    "A launch film, six-second cuts and vertical ads should feel like the same story. We plan the shots and usage rights together, so a new placement doesn’t mean a second shoot.",
    "What should we film and what should we generate?",
    "Use real footage when showing product fit, real people or a verifiable demonstration. Use generated scenes to explore worlds, lighting and variations that would be costly to stage.",
  ],
  [
    "artificial-intelligence",
    "Artificial Intelligence",
    "Give your team time back.",
    "We build AI around the work your team repeats, from reading customer requests to finding the right answer in a library of internal documents.",
    "Start with one queue of work. We compare the current process with a small pilot, count corrections and agree where a human must approve an action.",
    "Where is AI worth the cost?",
    "Pick a frequent task with a clear right answer. Include review time, mistakes and software costs when comparing the pilot with today’s process.",
  ],
  [
    "digital-technology",
    "Digital & Technology",
    "Make the next step obvious.",
    "We design enterprise websites, shops and software around the decisions people need to make. Your team gets tools it can keep using long after launch.",
    "A buyer may need a technical document, a quote or a quick reorder. We map those paths before the first layout and test them on the devices people actually use.",
    "How do we protect traffic during a rebuild?",
    "Export the pages that earn visits and enquiries. Match each URL to its new home, test redirects and compare search and form performance after launch.",
  ],
  [
    "marketing-growth",
    "Marketing & Growth",
    "Follow the lead all the way to a sale.",
    "We plan search, social and content campaigns around the customers you want, then connect sales feedback to the next decision about spend.",
    "If the cheapest leads rarely buy, more of them will waste the sales team’s time. We agree on a qualified lead, reconcile it with your CRM and review campaigns against revenue.",
    "When should we increase spend?",
    "Wait for a full buying cycle. Compare profit after delivery and marketing costs, check sales capacity and expand one audience or offer at a time.",
  ],
].map(([slug, name, line, intro, detail, q, a], i) => ({
  slug,
  name,
  line,
  intro,
  detail,
  q,
  a,
  i,
}));
export const services =
  `0|ai-video-ads|AI video advertising|Make more than one bet on launch day.|We build AI video ads for TikTok, YouTube and Meta around different reasons to buy, using your approved product images and claims.|Three opening scripts;Generated scenes and captioned vertical edits;A comparison of cost per order or qualified call|Can we use the same footage for every channel?|Keep the central idea and adapt the opening, pacing, captions and safe areas to each placement.|For a bag launch, compare a laptop fit demonstration with a morning commute. Keep the offer identical.
0|commercial-video-production|Commercial video production|Show what only a camera can prove.|We plan and shoot product demonstrations, launch films and customer interviews for paid and owned channels.|Treatment and shot list;Casting, location and production plan;Colour, sound and channel-specific masters|What determines the production budget?|Shoot days, talent rights, location, crew size and the number of final cuts drive the estimate.|A factory tour becomes a buyer’s guide when each shot answers a procurement question.
0|motion-graphics|Motion graphics|Explain the invisible parts of your product.|We animate interfaces, diagrams and identities so buyers can see how a complicated product works in seconds.|Storyboard and style frames;Timed animation with sound design;Looping web assets and social exports|Can animation work without sound?|Yes. We test the sequence muted and include captions and a static alternative for reduced motion.|Show a payment moving from checkout to settlement with one continuous visual thread.
0|brand-storytelling|Brand storytelling|Give your audience a story worth repeating.|We turn interviews with founders, customers and frontline staff into a brand narrative with details only your company could share.|Interview research;Narrative and voice guide;Launch story for film and web|What if we have no testimonials?|Start with a documented design choice or founder decision. Use customer quotes only with permission.|Trace the material decision that made a locally manufactured product easier to repair.
0|creative-campaigns|Creative campaigns|Give one idea room to travel.|We develop campaign concepts that stay recognisable from a billboard to a six-second video and a product page.|Audience insight and creative territories;Campaign identity and copy;Channel rollout and testing calendar|How do we choose a concept?|We compare each idea against the audience tension, product truth and action the campaign needs to inspire.|Translate one delivery promise into a launch film, outdoor headline and order tracker.
1|custom-ai-development|Custom AI development|Build AI that knows your business.|We create custom applications that search documents, extract information and draft responses using your approved sources and business rules.|Workflow and data audit;Working prototype with representative cases;Evaluation suite, deployment and monitoring plan|Do we need to train a model?|Often a search layer over approved documents and a tested existing model are enough. We compare approaches before funding custom training.|A tender assistant can find relevant past proposals, cite their sources and flag missing evidence.
1|ai-agents|AI agents|Hand off a task with clear limits.|We build assistants that can look up information, use approved tools and escalate exceptions to a person.|Action permissions and handoff rules;Tool-connected agent;Failure tests and activity logs|Can an agent make commitments?|Only actions you explicitly approve should run automatically. Pricing exceptions and irreversible decisions stay with a named reviewer.|An agent checks availability and prepares a booking for a rep to confirm.
1|ai-automation|Business automation|Get every enquiry to the right desk.|We connect forms, inboxes and CRM tools so leads get an owner, a deadline and a follow-up without manual retyping.|Process map;Routing, reminders and stop rules;Exception dashboard and training|Does every step need AI?|No. Reliable rules handle dates and assignments. AI can help when an unstructured message needs interpretation.|Route a Lagos installation request by area and alert a supervisor when the quote is overdue.
1|ai-integrations|AI integrations|Put the answer where the work happens.|We connect AI features to the software your team already opens each morning, with permissions that follow the user.|API feasibility review;Authentication and data mapping;Retry logic and integration tests|Can you work with older systems?|We check for supported APIs, exports and access controls. A scheduled import may be safer than a live write.|Surface a summary of unresolved tickets inside the account view before a renewal call.
1|ai-consulting|AI consulting|Decide which AI project deserves a budget.|We help leadership teams compare possible use cases, delivery costs and risks before committing to a build.|Team interviews;Value and feasibility scorecard;Pilot brief and adoption roadmap|Who should join the workshop?|Include the person doing the task, a business owner, a technical lead and someone responsible for data access.|Compare invoice extraction with support drafting by monthly volume, review time and cost of a mistake.
2|enterprise-websites|Enterprise websites|One website. Many teams. A clear way forward.|We build enterprise websites in Next.js with reusable page sections, structured content and publishing controls for busy marketing teams.|Content inventory and information architecture;Accessible design system and CMS templates;SEO migration, performance testing and training|Can marketing publish without a developer?|Yes. We define editable sections, preview and approval rules so teams can launch pages within a consistent design system.|Give regional teams their own campaigns while keeping product specifications in one shared source.
2|ecommerce-development|E-commerce development|Make it easy to complete the order.|We build mobile storefronts around how customers compare products, choose delivery and pay in Nigeria and overseas.|Catalogue and product page design;Payment and shipping integration;Checkout, refund and analytics testing|Can you integrate Paystack?|Yes, where supported by your platform and account. We test successful, cancelled and failed payments before launch.|Show delivery cost before the final step and measure whether more first-time buyers finish checkout.
2|custom-software|Custom software|Replace a fragile spreadsheet with a shared tool.|We build internal platforms and customer portals around your approval process, roles and reporting needs.|Requirements and prototype;Role-based application and integrations;Migration, testing and handover|Can we launch one department first?|Yes. Start with one complete workflow, validate it alongside the existing process and add departments in stages.|Let branches submit purchase requests and track approvals without chasing email threads.
2|mobile-applications|Mobile applications|Design for the moment someone reaches for a phone.|We develop mobile applications for customers and field teams, including flows that must survive unreliable connections.|Device and offline requirements;Interactive prototype and app development;Device testing and release support|Do we need an app or a mobile website?|Frequent use, offline work and device features favour an app. Occasional visitors may be better served by a fast site.|A field technician records a job offline and syncs the report when coverage returns.
2|ui-ux-design|UI/UX design|Find out where users hesitate.|We observe real tasks, prototype better routes and give engineering teams a documented interface system.|Usability research;Tested interactive flows;Components, states and developer handoff|Can you work with our developers?|Yes. We agree component constraints early and review the built experience alongside your engineers.|Watch buyers compare subscription plans and redesign the part where they lose track of differences.
3|google-ads-management|Google Ads management|Meet people already looking for you.|We manage paid search around high-intent queries, relevant landing pages and the quality of the calls or orders they generate.|Account and conversion audit;Keyword groups, exclusions and copy;Budget reviews against sales outcomes|Is advertising spend included?|You pay Google directly. We agree the management fee and media ceiling separately.|Separate installation enquiries from repair searches so each visitor sees the right offer.
3|meta-ads-management|Social media advertising|Find the message your buyers respond to.|We test creative, audiences and lead forms across Meta, TikTok and LinkedIn with a clear spending limit.|Platform and offer selection;Ad variants and tracking;Weekly creative and audience decisions|Which network should we start with?|Use buyer behaviour and available creative to choose one test. A product demo and a procurement offer often need different channels.|Compare a founder demonstration with a product close-up and check which leads convert to orders.
3|seo|SEO and GEO|Be useful when people compare their options.|We help search engines and answer systems understand your expertise through technical SEO, original evidence and direct answers to buyer questions.|Indexing and query audit;Topic clusters and internal links;Search visibility and enquiry reporting|Can you guarantee AI mentions?|No. Generative engine optimisation improves access to clear, verifiable information. Each answer system controls its citations.|Publish a comparison of installation options with real constraints, costs and a route to a survey.
3|lead-generation|Lead generation|Fill the diary with the right conversations.|We build landing pages, qualification forms and CRM follow-up around what your sales team considers a serious opportunity.|Buyer profile and offer;Lead capture and nurture sequence;Pipeline review by source|What counts as a qualified lead?|We agree on service area, need, timing and buying authority before launch. Sales feedback refines the definition.|A logistics company can ask for route and freight volume before assigning a meeting.
3|conversion-optimisation|Conversion optimisation|Make better use of the traffic you have.|We find where visitors abandon forms and checkouts, then test changes against completed sales and qualified enquiries.|Funnel and event audit;Prioritised experiment designs;Results review and implementation notes|What if traffic is too low for an A/B test?|Use observed usability sessions and error logs to identify friction. Avoid declaring a statistical winner on a handful of visits.|Check whether showing appointment availability before a long form improves attended bookings.`
    .split("\n")
    .map((row) => {
      const [index, slug, name, line, intro, offer, q, a, detail] =
        row.split("|");
      return {
        i: Number(index),
        slug,
        name,
        line,
        intro,
        offer: offer.split(";"),
        q,
        a,
        detail,
      };
    });
export const pages = [...pillars, ...services];
export const url = (item: { slug: string }) => {
  const sub = services.find((s) => s.slug === item.slug);
  if (sub) return "/services/" + pillars[sub.i].slug + "/" + sub.slug;
  return "/services/" + item.slug;
};
export const serviceUrl = (slug: string) => url({ slug });
export const team: { name: string; role: string; bio: string }[] = [];
export const markets = [
  ...sectors.map((s) => [s.slug, s.name, s.description, s.services] as const),
  [
    "b2b",
    "B2B companies",
    "A logistics firm can collect route requirements, offer a freight assessment and follow each accepted meeting through to a proposal.",
    [10, 15, 18],
  ],
  [
    "local-services",
    "Local service businesses",
    "Connect local searches with a quote form, route enquiries by area and confirm site visits with permission-based follow-up.",
    [15, 7, 18],
  ],
  [
    "ecommerce",
    "E-commerce brands",
    "Send buyers from a product video to the exact item. Measure paid orders, delivery costs, returns and repeat purchases.",
    [0, 11, 16],
  ],
] as const;
