import type { Metadata } from "next";
import { guides } from "@/lib/articles";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArticleCard, ArticleGrid } from "@/components/article-card";
import { NewsletterSection } from "@/components/newsletter-section";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Buying Guides for Portable Power & Solar",
  description:
    "Practical buying guides for portable power stations, solar panels, home backup and power banks. Understand watt-hours, surge loads, battery chemistry and more.",
  path: "/buying-guides",
});

const topics = Array.from(new Set(guides.map((guide) => guide.topic)));

export default function BuyingGuidesPage() {
  const [featured, ...rest] = guides;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Buying guides", href: "/buying-guides" },
          ]),
        ]}
      />
      <div className="container">
        <Breadcrumbs items={[{ name: "Buying guides", href: "/buying-guides" }]} />
      </div>

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">The guides</p>
          <h1>Buying guides</h1>
          <p className="lede">
            Clear explanations of the numbers behind portable power: watt-hours, output, surge loads, solar input and
            battery chemistry. Written so you can make your own decision.
          </p>
          <div className="anchor-row" aria-label="Guide topics">
            {topics.map((topic) => (
              <span key={topic} className="anchor-chip">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-tight">
        <ArticleCard article={featured} featured />
      </section>

      <section className="container section-tight">
        <h2 style={{ fontSize: "1.5rem", marginBottom: 18 }}>All guides</h2>
        <ArticleGrid articles={rest} />
      </section>

      <NewsletterSection />
    </>
  );
}
