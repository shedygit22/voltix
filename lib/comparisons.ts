import type { Article } from "./types";
import { guides } from "./articles";

/**
 * Comparison articles. Same structure as buying guides, rendered with a
 * comparison treatment on /comparisons.
 */
export const comparisons: Article[] = [
  {
    slug: "500wh-vs-1000wh-power-stations",
    kind: "comparison",
    title: "500Wh vs 1000Wh Power Stations: Which Size Do You Need?",
    excerpt:
      "Double the capacity is not double the usefulness. We compare weight, price class, runtime and the jobs each size actually handles.",
    label: "Comparison",
    topic: "Sizing",
    published: "2026-11-10",
    readingMinutes: 5,
    author: "Voltix Editorial Team",
    art: "station-small",
    image: "/images/guides/500wh-vs-1000wh-power-stations.jpg",
    imageAlt: "Two portable power stations of different capacities side by side",
    featured: true,
    relatedSlugs: ["what-does-1000wh-mean", "how-to-choose-a-portable-power-station"],
    faq: [
      {
        question: "Is 1000Wh better than 500Wh?",
        answer:
          "Only if you need longer runtime or heavier loads. 500Wh is lighter and cheaper; 1,000Wh runs a fridge longer and accepts more solar.",
      },
      {
        question: "Which one should I buy first?",
        answer:
          "For camping and travel, 500Wh; for home backup and basecamp, 1,000Wh. You can add capacity later.",
      },
      {
        question: "How much heavier is a 1000Wh station?",
        answer:
          "Roughly double: about 10-13kg versus 5-7kg. That matters if you carry it often.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The 500Wh and 1,000Wh classes are the two most common first purchases. The bigger one is not automatically better: it is heavier, pricier, and slower to charge from a small panel.",
      },
      {
        type: "table",
        headers: ["", "~500Wh class", "~1,000Wh class"],
        rows: [
          ["Typical weight", "5-7kg", "10-13kg"],
          ["Laptop charges (65Wh)", "~6-7", "~12-14"],
          ["Fridge compressor hours", "~2-3", "~5-6"],
          ["Solar to full charge", "Faster with a given panel", "Slower; wants 200-400W"],
          ["Portability", "One hand, easy", "Two hands or a cart"],
          ["Best for", "Camping, travel, small outages", "Home backup, basecamp, van"],
        ],
      },
      { type: "h2", text: "Choose 500Wh if..." },
      {
        type: "ul",
        items: [
          "You mainly charge laptops, phones, cameras, lights and a fan.",
          "You will carry it often, or store it in a small apartment.",
          "Your solar panel is small (100W or less).",
          "You want the lowest weight for a weekend trip.",
        ],
      },
      { type: "h2", text: "Choose 1,000Wh if..." },
      {
        type: "ul",
        items: [
          "You want to back up a fridge and the essentials for a day.",
          "You run a CPAP overnight plus other devices.",
          "You have (or plan) 200W+ of solar.",
          "You are building a van or basecamp where weight matters less.",
        ],
      },
      {
        type: "callout",
        title: "The overlap is real",
        text: "If you are unsure, buy the smaller one plus a good panel, and see where you run out. Capacity is easy to add later with a second device or a bigger station; regret about carrying 12kg on every trip is harder to undo.",
      },
      {
        type: "p",
        text: "For most first-time buyers with home-backup ambitions, the 1,000Wh class is the better single purchase. For camping and travel, the 500Wh class wins on weight and cost.",
      },
    ],
  },
  {
    slug: "portable-power-station-vs-inverter-system",
    kind: "comparison",
    title: "Portable Power Station vs Inverter System",
    excerpt:
      "An all-in-one station or a battery + inverter + charger build? Compare cost, flexibility, safety and effort.",
    label: "Comparison",
    topic: "System design",
    published: "2026-11-21",
    readingMinutes: 6,
    author: "Voltix Editorial Team",
    art: "station-large",
    image: "/images/guides/portable-power-station-vs-inverter-system.jpg",
    imageAlt: "Portable power station beside an inverter system",
    featured: true,
    relatedSlugs: ["portable-power-station-vs-generator", "calculating-home-backup-power-needs"],
    faq: [
      {
        question: "Is a DIY inverter system cheaper?",
        answer:
          "Often at larger sizes, yes, but you pay in effort, tools and safety risk. A certified station wins on simplicity and warranty.",
      },
      {
        question: "Can I expand a power station later?",
        answer:
          "Some allow add-on batteries; others do not. An inverter system can be expanded component by component.",
      },
      {
        question: "Which is better for a cabin?",
        answer:
          "A larger inverter system, usually, if it stays in one place. For renters and travel, a station.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A portable power station is a product. An inverter system is a project: you source a battery, an inverter, a charger and the wiring. Both can power your essentials; they differ sharply in effort and flexibility.",
      },
      {
        type: "table",
        headers: ["", "Portable power station", "Inverter system (DIY)"],
        rows: [
          ["Setup", "Plug and play", "Wiring, fuses, enclosure, tools"],
          ["Safety", "Certified all-in-one unit", "Depends on your work quality"],
          ["Scalability", "Limited or ecosystem-bound", "Highly flexible"],
          ["Cost per kWh", "Higher", "Often lower at larger sizes"],
          ["Warranty", "Single manufacturer", "Component by component"],
          ["Portability", "Good", "Usually fixed in place"],
          ["Best for", "Most households, camping, renters", "Off-grid cabins, tinkerers, large builds"],
        ],
      },
      { type: "h2", text: "Where the station wins" },
      {
        type: "ul",
        items: [
          "Renters and apartments: no installation, move it with you.",
          "You want something that works out of the box with a warranty.",
          "You need it to double as camping or travel power.",
          "You value integrated monitoring and protection.",
        ],
      },
      { type: "h2", text: "Where an inverter system wins" },
      {
        type: "ul",
        items: [
          "You want many kWh at a lower cost per watt-hour.",
          "You have a permanent location, like a cabin or garage shelf.",
          "You want to replace components independently.",
          "You enjoy the build and understand the electrical safety requirements.",
        ],
      },
      {
        type: "callout",
        title: "Safety first",
        text: "A DIY lithium system involves high current, fuses, correct cable gauges and a proper enclosure. If you are not confident with electrical work, a certified station (or an electrician) is the better choice. This is not a $50 experiment.",
      },
      {
        type: "p",
        text: "For a first backup system, a station is almost always the right call. For an off-grid cabin with a 10kWh bank, a purpose-built inverter system makes more sense. Match the tool to the scale.",
      },
    ],
  },
  {
    slug: "foldable-vs-rigid-solar-panels",
    kind: "comparison",
    title: "Foldable vs Rigid Solar Panels: What's the Difference?",
    excerpt:
      "Portability, price per watt, durability and mounting: choosing the right panel type for your power station or off-grid setup.",
    label: "Comparison",
    topic: "Solar",
    published: "2026-12-03",
    readingMinutes: 5,
    author: "Voltix Editorial Team",
    art: "panel-rigid",
    image: "/images/guides/foldable-vs-rigid-solar-panels.jpg",
    imageAlt: "Foldable and rigid solar panels compared outdoors",
    featured: true,
    relatedSlugs: ["choosing-a-solar-panel-for-your-power-station"],
    faq: [
      {
        question: "Are rigid panels more efficient?",
        answer:
          "Cell efficiency is similar, but rigid panels cost less per watt and last longer. Foldable ones win on portability.",
      },
      {
        question: "Can I mount a foldable panel permanently?",
        answer:
          "Not recommended; fabric and film wear out in weather. Use rigid panels for permanent mounts.",
      },
      {
        question: "Which is better for camping?",
        answer:
          "Foldable, unless you drive to the site and can transport a rigid panel.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The solar cells can be similar; the difference is how the panel is built and how you will use it. Foldable panels trade efficiency and price for portability. Rigid panels trade portability for durability and value.",
      },
      {
        type: "table",
        headers: ["", "Foldable / portable", "Rigid"],
        rows: [
          ["Portability", "Excellent; folds into a bag", "Poor; heavy and fragile"],
          ["Price per watt", "Higher", "Lower"],
          ["Durability", "Fabric and film wear over time", "Glass and aluminium frame"],
          ["Mounting", "Prop on the ground, angle by hand", "Roof, rack or permanent frame"],
          ["Wiring", "Often proprietary connectors", "Standard MC4"],
          ["Best for", "Camping, temporary charging", "Cabins, vans, sheds, permanent arrays"],
        ],
      },
      { type: "h2", text: "Choose foldable if..." },
      {
        type: "ul",
        items: [
          "The panel travels with you.",
          "You need to store it in a closet or car boot.",
          "You want plug-and-play compatibility with a station ecosystem.",
          "You accept a premium for convenience.",
        ],
      },
      { type: "h2", text: "Choose rigid if..." },
      {
        type: "ul",
        items: [
          "The panel stays in one place for months.",
          "You want maximum watts per dollar.",
          "You can mount it at a good angle and run proper cable.",
          "You are building a battery-based off-grid system with a charge controller.",
        ],
      },
      {
        type: "callout",
        title: "A practical combo",
        text: "Many owners keep a small foldable panel for travel and add cheap rigid panels at home. One station can often accept either, depending on connectors and voltage.",
      },
      {
        type: "p",
        text: "If the panel lives in a bag, buy foldable. If it lives on a roof, buy rigid. The worst outcome is a heavy rigid panel you never take anywhere.",
      },
    ],
  },
  {
    slug: "power-station-brands-what-differs",
    kind: "comparison",
    title: "Comparing Power Station Brands: What Actually Differs",
    excerpt:
      "Beyond capacity, brands differ in ecosystems, connectors, expansion, apps and service. Here is what to weigh before choosing.",
    label: "Comparison",
    topic: "Brands",
    published: "2026-12-12",
    readingMinutes: 6,
    author: "Voltix Editorial Team",
    art: "station-large",
    image: "/images/guides/power-station-brands-what-differs.jpg",
    imageAlt: "Three portable power stations of different sizes lined up on a wooden table in a living room",
    featured: false,
    relatedSlugs: ["how-to-choose-a-portable-power-station", "choosing-a-solar-panel-for-your-power-station"],
    faq: [
      {
        question: "What is the best power station brand?",
        answer:
          "There is no universal best. Compare connectors, expansion, app support, warranty and local service for the models you are considering.",
      },
      {
        question: "Does brand matter for solar panels?",
        answer:
          "Compatibility matters more: voltage window and connector. Brand ecosystems make pairing easier but can lock you in.",
      },
      {
        question: "Are expensive power stations better?",
        answer:
          "Not automatically. Look at the specs, cells, cycle rating and warranty rather than price alone.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Two stations with identical capacity and output can still be very different purchases. The brand-level factors below usually matter more after the first month than the headline specs.",
      },
      { type: "h2", text: "Ecosystem and connectors" },
      {
        type: "p",
        text: "Some brands use proprietary solar connectors and sell panels designed for their stations. That is convenient if you stay in one ecosystem and annoying if you mix. MC4 and XT60 compatibility gives you far more panel choice. Check the connector before you commit.",
      },
      { type: "h2", text: "Expansion" },
      {
        type: "p",
        text: "Modular systems let you add batteries later. For home backup, that is valuable. For camping, it usually just adds cost. Decide whether expansion is a real plan or a spec-sheet fantasy.",
      },
      { type: "h2", text: "App and firmware" },
      {
        type: "ul",
        items: [
          "Does the app work in your region and language?",
          "Are firmware updates delivered reliably?",
          "Can you control solar charging and output limits?",
          "Is the app required for basic use? (It should not be.)",
        ],
      },
      { type: "h2", text: "Warranty and local support" },
      {
        type: "p",
        text: "A five-year warranty is only as good as the service network in your country. Check where repairs or returns happen, what shipping costs, and whether the battery is covered separately. Reviews of support experience are worth reading, with the usual grain of salt.",
      },
      { type: "h2", text: "What to ignore" },
      {
        type: "ul",
        items: [
          "'X times the lifespan' without a cycle count and end-of-life capacity.",
          "Peak watt claims without continuous ratings.",
          "Marketing names for ordinary features (every inverter converts DC to AC).",
          "Star ratings on a manufacturer's own site.",
        ],
      },
      {
        type: "callout",
        title: "Our approach",
        text: "Voltix compares published specifications and documented features, not hands-on test results. We do not claim to have tested products, and we do not publish ratings we cannot verify.",
      },
      {
        type: "p",
        text: "Shortlist by capacity and output, then choose between the finalists on connectors, warranty and support in your country. Those are the differences you will live with.",
      },
    ],
  },
];

export function getComparison(slug: string): Article | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export const allArticles: Article[] = [...guides, ...comparisons];

export function getArticle(slug: string): Article | undefined {
  return allArticles.find((a) => a.slug === slug);
}

export function relatedArticles(article: Article, limit = 3): Article[] {
  const explicit = (article.relatedSlugs ?? [])
    .map((slug) => getArticle(slug))
    .filter((a): a is Article => Boolean(a));
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const sameTopic = allArticles.filter(
    (a) => a.slug !== article.slug && a.topic === article.topic && !explicit.includes(a),
  );
  return [...explicit, ...sameTopic].slice(0, limit);
}

export function latestArticles(limit = 3, kind?: Article["kind"]): Article[] {
  return allArticles
    .filter((a) => (kind ? a.kind === kind : true))
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, limit);
}
