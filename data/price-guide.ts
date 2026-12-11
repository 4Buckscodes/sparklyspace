/**
 * Guide ("from") prices, taken from the Sparkly Space price list.
 * Shown on each service page. Final prices are still confirmed in a free quote,
 * so keep the wording "from" and update this file when prices change.
 */

export interface PriceRow {
  label: string;
  price: string;
  /** Property key used by the booking form to look up a guide price. */
  key?: "studio" | "flat-1" | "flat-2" | "house-2" | "house-3" | "house-4";
  /** Numeric guide price in pounds, where the price is a flat "from" figure. */
  amount?: number;
}

export interface PriceTable {
  heading: string;
  rows: PriceRow[];
}

export interface PriceGuide {
  /** Short "from" price shown on the booking form's service cards. */
  from: string;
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
    from: "£60",
    tables: [
      {
        heading: "Standard clean (weekly, fortnightly or monthly), from",
        rows: [
          { label: "1-bedroom flat", price: "£60", key: "flat-1", amount: 60 },
          { label: "2-bedroom flat", price: "£80", key: "flat-2", amount: 80 },
          { label: "2-bedroom house", price: "£95", key: "house-2", amount: 95 },
          { label: "3-bedroom house", price: "£105", key: "house-3", amount: 105 },
          { label: "4-bedroom house", price: "£120", key: "house-4", amount: 120 },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "deep-cleaning": {
    from: "£90",
    tables: [
      {
        heading: "Deep clean / one-off clean, from",
        rows: [
          { label: "1-bedroom flat", price: "£90", key: "flat-1", amount: 90 },
          { label: "2-bedroom flat", price: "£120", key: "flat-2", amount: 120 },
          { label: "2-bedroom house", price: "£140", key: "house-2", amount: 140 },
          { label: "3-bedroom house", price: "£160", key: "house-3", amount: 160 },
          { label: "4-bedroom house", price: "£190", key: "house-4", amount: 190 },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "end-of-tenancy-cleaning": {
    from: "£100",
    tables: [
      {
        heading: "End of tenancy clean, from",
        rows: [
          { label: "Studio flat", price: "£100", key: "studio", amount: 100 },
          { label: "1-bedroom flat", price: "£130", key: "flat-1", amount: 130 },
          { label: "2-bedroom flat", price: "£160", key: "flat-2", amount: 160 },
          { label: "3-bedroom house", price: "£190", key: "house-3", amount: 190 },
          { label: "4-bedroom house", price: "£230", key: "house-4", amount: 230 },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "custom-cleaning": {
    from: "£140",
    tables: [
      {
        heading: "After builders clean, from",
        rows: [
          { label: "1-bedroom flat", price: "£140", key: "flat-1", amount: 140 },
          { label: "2-bedroom house", price: "£180", key: "house-2", amount: 180 },
          { label: "3-bedroom house", price: "£220", key: "house-3", amount: 220 },
        ],
      },
    ],
    notes: PRICE_NOTES,
  },
  "commercial-cleaning": {
    from: "£17/hr",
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
