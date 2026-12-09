/**
 * Guide ("from") prices, taken from the Sparkly Space price list.
 * Shown on each service page. Final prices are still confirmed in a free quote,
 * so keep the wording "from" and update this file when prices change.
 */

export interface PriceRow {
  label: string;
  price: string;
}

export interface PriceTable {
  heading: string;
  rows: PriceRow[];
}

export interface PriceGuide {
  tables: PriceTable[];
  notes?: string[];
}

export const PRICE_NOTES: string[] = [
  "Prices include labour and basic cleaning products.",
  "Parking charges may apply if there is no free parking nearby.",
  "Weekend and emergency bookings are available.",
];

/** Keyed by service slug. Services without an entry show the quote process only. */
export const priceGuides: Record<string, PriceGuide> = {
  "residential-cleaning": {
    tables: [
      {
        heading: "Standard clean (weekly, fortnightly or monthly), from",
        rows: [
          { label: "1-bedroom flat", price: "£60" },
          { label: "2-bedroom flat", price: "£80" },
          { label: "2-bedroom house", price: "£95" },
          { label: "3-bedroom house", price: "£105" },
          { label: "4-bedroom house", price: "£120" },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "deep-cleaning": {
    tables: [
      {
        heading: "Deep clean / one-off clean, from",
        rows: [
          { label: "1-bedroom flat", price: "£90" },
          { label: "2-bedroom flat", price: "£120" },
          { label: "2-bedroom house", price: "£140" },
          { label: "3-bedroom house", price: "£160" },
          { label: "4-bedroom house", price: "£190" },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "end-of-tenancy-cleaning": {
    tables: [
      {
        heading: "End of tenancy clean, from",
        rows: [
          { label: "Studio flat", price: "£100" },
          { label: "1-bedroom flat", price: "£130" },
          { label: "2-bedroom flat", price: "£160" },
          { label: "3-bedroom house", price: "£190" },
          { label: "4-bedroom house", price: "£230" },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "custom-cleaning": {
    tables: [
      {
        heading: "After builders clean, from",
        rows: [
          { label: "1-bedroom flat", price: "£140" },
          { label: "2-bedroom house", price: "£180" },
          { label: "3-bedroom house", price: "£220" },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "commercial-cleaning": {
    tables: [
      {
        heading: "Office and commercial cleaning",
        rows: [
          { label: "Daily clean", price: "from £17 an hour" },
          { label: "Weekly visits", price: "from £20 an hour" },
          { label: "One-off deep clean", price: "from £100" },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
};
