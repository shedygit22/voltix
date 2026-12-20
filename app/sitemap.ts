import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products } from "@/lib/products";
import { allArticles } from "@/lib/comparisons";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");

  const staticPaths: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/solar-power-stations", priority: 0.9 },
    { path: "/solar-panels", priority: 0.9 },
    { path: "/power-banks", priority: 0.9 },
    { path: "/buying-guides", priority: 0.8 },
    { path: "/comparisons", priority: 0.8 },
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.5 },
    { path: "/affiliate-disclosure", priority: 0.3 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];

  return [
    ...staticPaths.map((item) => ({
      url: `${base}${item.path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: item.priority,
    })),
    ...products.map((product) => ({
      url: `${base}/products/${product.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...allArticles.map((article) => ({
      url: `${base}${article.kind === "guide" ? "/buying-guides" : "/comparisons"}/${article.slug}`,
      lastModified: new Date(article.updated ?? article.published),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
