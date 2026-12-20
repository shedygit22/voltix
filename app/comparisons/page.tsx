import type { Metadata } from "next";
import { comparisons } from "@/lib/comparisons";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArticleGrid } from "@/components/article-card";
import { NewsletterSection } from "@/components/newsletter-section";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Portable Power & Solar Comparisons",
  description:
    "Head-to-head comparisons of portable power stations, inverter systems and solar panels, using only verified published specifications.",
  path: "/comparisons",
});

export default function ComparisonsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Comparisons", href: "/comparisons" },
          ]),
        ]}
      />
      <div className="container">
        <Breadcrumbs items={[{ name: "Comparisons", href: "/comparisons" }]} />
      </div>

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Head to head</p>
          <h1>Comparisons</h1>
          <p className="lede">
            Two options, one decision. Each comparison focuses on the trade-offs that change depending on how you will
            actually use the product, using published specifications rather than hands-on claims.
          </p>
        </div>
      </section>

      <section className="container section-tight">
        <ArticleGrid articles={comparisons} />
      </section>

      <NewsletterSection />
    </>
  );
}
