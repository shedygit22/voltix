import type { Metadata } from "next";
import { getCategory } from "@/lib/categories";
import { CategoryPage } from "@/components/category-page";
import { pageMetadata } from "@/lib/seo";

const category = getCategory("solar-power-stations")!;

export const metadata: Metadata = pageMetadata({
  title: "Portable Power Stations & Solar Generators",
  description: category.description,
  path: category.href,
});

export default function SolarPowerStationsPage() {
  return <CategoryPage category={category} />;
}
