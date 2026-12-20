/**
 * Central site configuration.
 * Change the brand, contact details, URLs and affiliate settings here once
 * and they update across the whole website.
 */

export const site = {
  name: "Voltix",
  legalName: "Voltix Technology",
  tagline: "Power Smarter. Live Better.",
  description:
    "Voltix helps people discover smarter technology, understand their options, and make better buying decisions. Independent guides and comparisons for portable power stations, solar panels, power banks and home backup power.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://voltix.example.com",
  locale: "en_US",
  language: "en",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@voltix.example.com",
  foundedYear: 2026,
  social: {
    x: "https://x.com/",
    youtube: "https://youtube.com/",
    instagram: "https://instagram.com/",
  },
} as const;

/** Editorial identity. Update when named editors join the team. */
export const editorial = {
  teamName: "Voltix Editorial Team",
  methodologyAnchor: "/about#editorial-standards",
} as const;

/**
 * Affiliate programme configuration.
 *
 * Until the AliExpress Affiliate Program application is approved:
 *  - `enabled` stays false
 *  - `trackingId` stays null
 *  - products without an `affiliateUrl` show an internal "View details" action
 *
 * After approval, set `enabled: true`, add your tracking ID and paste the
 * approved affiliate URL into each product in `lib/products.ts`.
 */
export const affiliate = {
  enabled: false,
  network: "AliExpress Affiliate Program",
  trackingId: null as string | null,
  disclosurePath: "/affiliate-disclosure",
} as const;

/** Adds optional campaign parameters to an affiliate URL when configured. */
export function withAffiliateTracking(url: string, campaign?: string): string {
  if (!affiliate.trackingId) return url;
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.has("aff_platform")) parsed.searchParams.set("aff_platform", "default");
    parsed.searchParams.set("aff_id", affiliate.trackingId);
    if (campaign) parsed.searchParams.set("aff_campaign", campaign);
    return parsed.toString();
  } catch {
    return url;
  }
}

/** rel attributes for outbound commercial links. */
export const sponsoredRel = "sponsored nofollow noopener noreferrer";

export const nav = [
  { label: "Power Stations", href: "/solar-power-stations" },
  { label: "Solar Panels", href: "/solar-panels" },
  { label: "Power Banks", href: "/power-banks" },
  { label: "Buying Guides", href: "/buying-guides" },
  { label: "Comparisons", href: "/comparisons" },
] as const;

export const footerLinks = {
  explore: [
    { label: "Portable Power Stations", href: "/solar-power-stations" },
    { label: "Solar Panels", href: "/solar-panels" },
    { label: "Power Banks & Charging", href: "/power-banks" },
    { label: "Buying Guides", href: "/buying-guides" },
    { label: "Product Comparisons", href: "/comparisons" },
    { label: "Search", href: "/search" },
  ],
  company: [
    { label: "About Voltix", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Editorial standards", href: "/about#editorial-standards" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
} as const;
