import type { Metadata } from "next";
import { buildSearchIndex } from "@/lib/search";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SearchClient } from "@/components/search-client";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Search",
    description: "Search Voltix products, buying guides, comparisons and pages.",
    path: "/search",
  }),
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const index = buildSearchIndex();

  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Search", href: "/search" }]} />
      </div>
      <div className="container search-page">
        <h1>Search</h1>
        <p className="page-intro">
          Find products, categories, buying guides, comparisons and pages. Try “solar”, “1000Wh”, “camping” or
          “LiFePO4”.
        </p>
        <SearchClient index={index} initialQuery={q ?? ""} />
      </div>
    </>
  );
}
