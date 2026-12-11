import { services } from "@/data/services";
import { priceGuides, type PriceRow } from "@/data/price-guide";

export type GuidePrice =
  | { kind: "fixed"; amount: number; basis: string }
  | { kind: "hourly"; rates: { label: string; price: string }[] }
  | { kind: "quote" };

const HOUSE_TYPES = ["Terraced House", "Semi-Detached House", "Detached House"];

function rowKeyFor(propertyType: string, bedrooms: number): PriceRow["key"] | null {
  if (propertyType === "Flat/Apartment") {
    if (bedrooms === 1) return "flat-1";
    if (bedrooms === 2) return "flat-2";
    return null;
  }
  if (HOUSE_TYPES.includes(propertyType)) {
    if (bedrooms >= 1 && bedrooms <= 2) return "house-2";
    if (bedrooms === 3) return "house-3";
    if (bedrooms === 4) return "house-4";
  }
  return null;
}

/**
 * Guide ("from") price for the booking form, from data/price-guide.ts.
 * Returns "quote" when the price list has no matching figure, so the form never
 * guesses a price. The final price is always confirmed in a quote.
 */
export function getGuidePrice(serviceId: string, propertyType: string, bedrooms: number): GuidePrice {
  const service = services.find((s) => s.id === serviceId);
  const guide = service ? priceGuides[service.slug] : undefined;
  if (!service || !guide) return { kind: "quote" };

  if (service.id === "commercial") {
    return { kind: "hourly", rates: guide.tables[0].rows.map((r) => ({ label: r.label, price: r.price })) };
  }

  // The after-builders list sits on the custom service, which covers many job types.
  if (service.id === "custom") return { kind: "quote" };

  const key = rowKeyFor(propertyType, bedrooms);
  const row = key ? guide.tables[0].rows.find((r) => r.key === key) : undefined;
  if (!row || row.amount === undefined) return { kind: "quote" };
  return { kind: "fixed", amount: row.amount, basis: row.label };
}

/** "From £60" style label for a service card, or null if the service has no guide price. */
export function getStartingLabel(serviceId: string): string | null {
  const service = services.find((s) => s.id === serviceId);
  const guide = service ? priceGuides[service.slug] : undefined;
  if (!service || !guide || service.id === "custom") return null;
  return guide.from;
}

/** One-line text for the enquiry message. */
export function describeGuidePrice(price: GuidePrice): string | null {
  if (price.kind === "fixed") return `From £${price.amount} (${price.basis})`;
  if (price.kind === "hourly") return price.rates.map((r) => `${r.label}: ${r.price}`).join("; ");
  return null;
}
