import type { Metadata } from "next";
import { site } from "./site";
import type { Article, Product } from "./types";
import { formatDate } from "./format";

const ogImage = "/og.png";

export function absoluteUrl(path = ""): string {
  const base = site.url.replace(/\/$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "product";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  image = ogImage,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type: type === "product" ? "website" : type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name} - ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [image],
    },
  };
}

export function articleMetadata(article: Article): Metadata {
  const section = article.kind === "guide" ? "/buying-guides" : "/comparisons";
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `${section}/${article.slug}`,
    type: "article",
    publishedTime: article.published,
    modifiedTime: article.updated ?? article.published,
  });
}

export function productMetadata(product: Product): Metadata {
  return pageMetadata({
    title: `${product.brand} ${product.name}`,
    description: product.tagline,
    path: `/products/${product.slug}`,
    type: "product",
  });
}

/* ------------------------------ JSON-LD ------------------------------ */

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    description: site.description,
    email: site.email,
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@type": "Organization", name: site.name },
    potentialAction: {
      "@type": "SearchAction",
      target: `${site.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function articleJsonLd(article: Article): JsonLd {
  const section = article.kind === "guide" ? "/buying-guides" : "/comparisons";
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: absoluteUrl(`${section}/${article.slug}`),
    url: absoluteUrl(`${section}/${article.slug}`),
    articleSection: article.label,
  };
}

/**
 * Product schema without offers or ratings: we only include facts we hold.
 * Add an `offers` block once a verified price and seller exist.
 */
export function productJsonLd(product: Product): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.brand} ${product.name}`,
    description: product.tagline,
    brand: { "@type": "Brand", name: product.brand },
    category: product.useCase,
    url: absoluteUrl(`/products/${product.slug}`),
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function articleDates(article: Article): { published: string; updated: string } {
  return { published: formatDate(article.published), updated: formatDate(article.updated ?? article.published) };
}
