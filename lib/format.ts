import type { Product } from "./types";

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "Not yet verified";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(date);
}

export function formatPrice(price: number | null, currency = "USD"): string {
  if (price === null) return "Check latest price";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatWatts(value: number | null | undefined): string | null {
  return value ? `${new Intl.NumberFormat("en-US").format(value)}W` : null;
}

export function formatWh(value: number | null | undefined): string | null {
  return value ? `${new Intl.NumberFormat("en-US").format(value)}Wh` : null;
}

export function formatMah(value: number | null | undefined): string | null {
  return value ? `${new Intl.NumberFormat("en-US").format(value)}mAh` : null;
}

/** Small spec chips shown on product cards. Only real, populated values. */
export function productChips(product: Product): string[] {
  const { specs } = product;
  const chips: string[] = [];
  if (specs.capacityWh) chips.push(formatWh(specs.capacityWh)!);
  if (specs.outputW) chips.push(`${formatWatts(specs.outputW)} output`);
  if (!specs.outputW && specs.maxOutputW) chips.push(`${formatWatts(specs.maxOutputW)} output`);
  if (specs.panelWatts) chips.push(`${formatWatts(specs.panelWatts)} solar`);
  if (specs.batteryMah) chips.push(formatMah(specs.batteryMah)!);
  if (specs.chemistry) chips.push(specs.chemistry);
  return chips.slice(0, 3);
}

export function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
