import type { Metadata } from "next";
import { getCategory } from "@/lib/categories";
import { CategoryPage } from "@/components/category-page";
import { pageMetadata } from "@/lib/seo";

const category = getCategory("solar-panels")!;

export const metadata: Metadata = pageMetadata({
  title: "Portable, Foldable & Rigid Solar Panels",
  description: category.description,
  path: category.href,
});

export default function SolarPanelsPage() {
  return <CategoryPage category={category} />;
}
