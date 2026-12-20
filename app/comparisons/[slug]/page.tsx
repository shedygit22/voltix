import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { comparisons, getComparison } from "@/lib/comparisons";
import { articleJsonLd, articleMetadata, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";
import { JsonLd } from "@/components/json-ld";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return comparisons.map((comparison) => ({ slug: comparison.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) return { title: "Comparison not found" };
  return articleMetadata(comparison);
}

export default async function ComparisonPage({ params }: PageProps) {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) notFound();
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(comparison),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Comparisons", href: "/comparisons" },
            { name: comparison.title, href: `/comparisons/${comparison.slug}` },
          ]),
          ...(comparison.faq ? [faqJsonLd(comparison.faq)] : []),
        ]}
      />
      <ArticleLayout article={comparison} />
    </>
  );
}
