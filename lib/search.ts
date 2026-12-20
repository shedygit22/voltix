import { products } from "./products";
import { allArticles } from "./comparisons";
import { categories } from "./categories";
import type { SearchItem } from "./types";

/** Static pages included in site search. */
const pages: SearchItem[] = [
  {
    title: "Home",
    href: "/",
    kind: "Page",
    description: "Voltix - power smarter, live better.",
    keywords: "voltix home portable power solar",
  },
  {
    title: "About Voltix",
    href: "/about",
    kind: "Page",
    description: "Who we are and how we research and recommend products.",
    keywords: "about editorial standards methodology who we are",
  },
  {
    title: "Contact",
    href: "/contact",
    kind: "Page",
    description: "Questions, corrections and partnership enquiries.",
    keywords: "contact email partnership support",
  },
  {
    title: "Affiliate Disclosure",
    href: "/affiliate-disclosure",
    kind: "Page",
    description: "How Voltix earns from affiliate links.",
    keywords: "affiliate disclosure commissions aliexpress",
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
    kind: "Page",
    description: "How we handle data, cookies and analytics.",
    keywords: "privacy cookies analytics data",
  },
  {
    title: "Terms & Conditions",
    href: "/terms",
    kind: "Page",
    description: "Terms of use for the Voltix website.",
    keywords: "terms conditions legal liability",
  },
];

/** Builds the full search index. The search page filters this client-side. */
export function buildSearchIndex(): SearchItem[] {
  const productItems: SearchItem[] = products.map((p) => ({
    title: `${p.brand} ${p.name}`,
    href: `/products/${p.slug}`,
    kind: "Product",
    description: p.tagline,
    keywords: [p.brand, p.category, p.useCase, p.specs.capacityWh ?? "", p.specs.chemistry ?? ""].join(" "),
  }));

  const categoryItems: SearchItem[] = categories.map((c) => ({
    title: c.shortName,
    href: c.href,
    kind: "Category",
    description: c.description,
    keywords: c.useCases.join(" "),
  }));

  const articleItems: SearchItem[] = allArticles.map((a) => ({
    title: a.title,
    href: `${a.kind === "guide" ? "/buying-guides" : "/comparisons"}/${a.slug}`,
    kind: a.kind === "guide" ? "Guide" : "Comparison",
    description: a.excerpt,
    keywords: `${a.topic} ${a.label}`,
  }));

  return [...productItems, ...categoryItems, ...articleItems, ...pages];
}
