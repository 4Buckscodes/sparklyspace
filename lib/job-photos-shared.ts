// Safe to import from client components (no server-only code).

export const PHOTO_TAGS = [
  "Kitchens",
  "Bathrooms",
  "Deep clean",
  "End of tenancy",
  "Carpets",
  "Commercial",
  "Airbnb & holiday let",
  "Other",
] as const;

export type PhotoStatus = "pending" | "approved" | "rejected";
export type PhotoRole = "single" | "before" | "after";
export type PairKind = "slider" | "pair";
