export type CategorySlug = "solar-power-stations" | "solar-panels" | "power-banks";

export type ArtVariant =
  | "station-large"
  | "station-small"
  | "panel-foldable"
  | "panel-rigid"
  | "powerbank"
  | "charger"
  | "hero"
  | "camping"
  | "home";

export interface ProductSpecs {
  capacityWh?: number | null;
  outputW?: number | null;
  chemistry?: string | null;
  solarInputW?: number | null;
  batteryMah?: number | null;
  maxOutputW?: number | null;
  panelWatts?: number | null;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  /** Editorial grouping within a category, e.g. "Home backup". */
  useCase: string;
  tagline: string;
  description: string;
  /** Optional real photograph. When absent, an illustration is rendered. */
  image?: string;
  imageAlt?: string;
  imageCredit?: ImageCredit;
  art: ArtVariant;
  specs: ProductSpecs;
  advantages: string[];
  limitations: string[];
  bestFor: string[];
  source: string;
  sourceUrl?: string | null;
  affiliateUrl: string | null;
  price: number | null;
  currency: string;
  lastVerified: string | null;
  availability: "available" | "check" | "discontinued";
  featured: boolean;
  /** Demonstration / preview listing without a live affiliate offer. */
  preview: boolean;
}

export interface ImageCredit {
  artist: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string;
  /** Optional context, e.g. "not the exact model". */
  note?: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  href: string;
  headline: string;
  description: string;
  intro: string;
  art: ArtVariant;
  /** Optional real photograph for the category hero. */
  image?: string;
  /** Optional photograph for the homepage category card. */
  cardImage?: string;
  imageAlt?: string;
  imageCredit?: ImageCredit;
  useCases: string[];
  buyingTips: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  /** Future expansion is handled by adding categories here. */
  active: boolean;
}

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "quote"; text: string; cite?: string };

export interface Article {
  slug: string;
  kind: "guide" | "comparison";
  title: string;
  excerpt: string;
  /** Short category label, e.g. "Buying guide" or "Comparison". */
  label: string;
  topic: string;
  published: string;
  updated?: string;
  readingMinutes: number;
  author: string;
  art: ArtVariant;
  /** Optional real photograph for the article header and card. */
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  relatedProductIds?: string[];
  relatedSlugs?: string[];
  /** Visible FAQ block; also emitted as FAQPage structured data. */
  faq?: { question: string; answer: string }[];
  body: Block[];
}

export interface SearchItem {
  title: string;
  href: string;
  kind: "Product" | "Guide" | "Comparison" | "Page" | "Category";
  description: string;
  keywords: string;
}
