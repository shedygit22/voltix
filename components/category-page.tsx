import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";
import { productsByCategory, useCases } from "@/lib/products";
import { latestArticles } from "@/lib/comparisons";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { ProductArt } from "./product-art";
import { ProductGrid } from "./product-card";
import { Breadcrumbs } from "./breadcrumbs";
import { Icon } from "./icons";
import { JsonLd } from "./json-ld";
import { ArticleGrid } from "./article-card";

export function CategoryPage({ category }: { category: Category }) {
  const products = productsByCategory(category.slug);
  const groups = useCases(category.slug);
  const related = latestArticles(3);
  const crumbs = [
    { name: category.shortName, href: category.href },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", href: "/" }, ...crumbs]),
          faqJsonLd(category.faq),
        ]}
      />
      <div className="container">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Product discovery</p>
            <h1>{category.headline}</h1>
            <p className="lede">{category.description}</p>
            <div className="anchor-row" aria-label="Jump to a use case">
              {category.useCases.map((useCase) => (
                <a
                  key={useCase}
                  className="anchor-chip"
                  href={`#${useCase.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                >
                  {useCase}
                </a>
              ))}
            </div>
          </div>
          <figure className="page-hero-art page-hero-figure">
            {category.image ? (
              <Image
                src={category.image}
                alt={category.imageAlt ?? `${category.shortName} photograph`}
                fill
                sizes="(min-width: 960px) 480px, 100vw"
                className="page-hero-photo"
              />
            ) : (
              <ProductArt variant={category.art} />
            )}
            {category.imageCredit && (
              <figcaption>
                Photo: {category.imageCredit.artist} · {category.imageCredit.license} ·{" "}
                <a href={category.imageCredit.sourceUrl} target="_blank" rel="noopener noreferrer">
                  Wikimedia Commons
                </a>
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      <section className="container section-tight">
        <p className="affiliate-note">
          <Icon name="info" size={15} />
          <span>
            Preview catalogue: these are demonstration listings with manufacturer-published specifications, no prices
            and no affiliate offers yet. <Link href="/affiliate-disclosure">Read our disclosure</Link>.
          </span>
        </p>
        <div className="prose" style={{ maxWidth: "78ch" }}>
          <p>{category.intro}</p>
        </div>
      </section>

      <div className="container">
        {groups.map((group) => {
          const groupProducts = products.filter((product) => product.useCase === group);
          if (!groupProducts.length) return null;
          return (
            <section
              key={group}
              id={group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
              className="use-case"
              aria-labelledby={`group-${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            >
              <div className="use-case-header">
                <h2 id={`group-${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{group}</h2>
                <span>
                  {groupProducts.length} {groupProducts.length === 1 ? "listing" : "listings"}
                </span>
              </div>
              <ProductGrid products={groupProducts} />
            </section>
          );
        })}
      </div>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Before you buy</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)", marginBottom: 24 }}>How to choose</h2>
            <div className="tips-list">
              {category.buyingTips.map((tip) => (
                <div key={tip.title} className="tip">
                  <h3>{tip.title}</h3>
                  <p>{tip.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <p className="eyebrow-sm">Quick checklist</p>
            <ul className="checklist" style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 10 }}>
              {[
                "Add up the watts you need at once",
                "Estimate watt-hours for a day",
                "Check continuous and surge output",
                "Confirm your solar panel voltage",
                "Compare cycle life, not just capacity",
                "Check warranty and local support",
              ].map((item) => (
                <li key={item} style={{ display: "flex", gap: 8, fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                  <Icon name="check" size={16} style={{ color: "var(--accent)", flex: "none", marginTop: 3 }} />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/buying-guides" className="text-link" style={{ marginTop: 16 }}>
              Read the full guides <Icon name="arrow-right" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <h2 style={{ fontSize: "1.5rem", marginBottom: 18 }}>Common questions</h2>
          <div className="faq">
            {category.faq.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <h2 style={{ fontSize: "1.5rem", marginBottom: 18 }}>Related reading</h2>
          <ArticleGrid articles={related} />
        </div>
      </section>
    </>
  );
}
