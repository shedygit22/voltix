import type { Metadata } from "next";
import { getCategory } from "@/lib/categories";
import { CategoryPage } from "@/components/category-page";
import { pageMetadata } from "@/lib/seo";

const category = getCategory("power-banks")!;

export const metadata: Metadata = pageMetadata({
  title: "Power Banks & Charging Gadgets",
  description: category.description,
  path: category.href,
});

export default function PowerBanksPage() {
  return <CategoryPage category={category} />;
}
