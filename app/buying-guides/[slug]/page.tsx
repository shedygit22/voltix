import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/lib/articles";
import { articleJsonLd, articleMetadata, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";
import { JsonLd } from "@/components/json-ld";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return articleMetadata(guide);
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(guide),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Buying guides", href: "/buying-guides" },
            { name: guide.title, href: `/buying-guides/${guide.slug}` },
          ]),
          ...(guide.faq ? [faqJsonLd(guide.faq)] : []),
        ]}
      />
      <ArticleLayout article={guide} />
    </>
  );
}
