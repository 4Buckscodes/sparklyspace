export interface ServiceExtra {
  id: string;
  name: string;
  description: string;
  price: number;
  /** Display price, e.g. "£30" or "From £25". Overrides the numeric price on the service page. */
  priceLabel?: string;
  icon?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  tagline: string;
  basePrice: number; // Base price for 1 bed 1 bath, or minimum entry price
  pricePerBedroom: number;
  pricePerBathroom: number;
  minimumCharge: number;
  isQuoteOnly: boolean;
  includedScope: string[];
  extras: ServiceExtra[];
}

export const services: ServiceItem[] = [
  {
    id: "residential",
    name: "Residential Cleaning",
    slug: "residential-cleaning",
    tagline: "Restore calm and order to your home.",
    description: "A consistent, high-standard clean customised to your weekly or fortnightly routine. We handle the chores, giving you back your evenings and weekends.",
    basePrice: 0,
    pricePerBedroom: 0,
    pricePerBathroom: 0,
    minimumCharge: 0,
    isQuoteOnly: true,
    includedScope: [
      "Sanitising and polishing all countertops, sinks, and kitchen surfaces",
      "Vacuuming carpets and sanitising hard floors throughout",
      "Deep cleaning and disinfecting toilets, basins, showers, and baths",
      "Dusting furniture, fixtures, and reachable skirting boards",
      "Emptying waste bins, replacing liners, and organising clutter",
      "Making beds with fresh linens (if laid out for the team)"
    ],
    extras: [
      { id: "oven", name: "Inside Oven", description: "Deep cleaning of grease, burnt food, and racks", price: 0, priceLabel: "£30" },
      { id: "fridge", name: "Inside Fridge", description: "Detailed cleaning and disinfection of shelves and drawers", price: 0, priceLabel: "£15" },
      { id: "windows", name: "Interior Windows", description: "Wiping glass, frames, and sills from the inside", price: 0, priceLabel: "From £25" },
      { id: "carpet", name: "Carpet Deep Clean", description: "Professional hot water extraction for a single room", price: 0, priceLabel: "From £25" },
      { id: "balcony", name: "Balcony / Patio Sweep", description: "Sweeping debris and wiping handrails", price: 0 }
    ]
  },
  {
    id: "deep-clean",
    name: "Deep Cleaning",
    slug: "deep-cleaning",
    tagline: "A thorough, top-to-bottom refresh.",
    description: "Highly recommended for first-time bookings or properties requiring intense care. We focus on limescale removal, built-up dust, and sanitising hard-to-reach areas.",
    basePrice: 0,
    pricePerBedroom: 0,
    pricePerBathroom: 0,
    minimumCharge: 0,
    isQuoteOnly: true,
    includedScope: [
      "Everything in our core Residential Cleaning checklist",
      "Meticulous cleaning of skirting boards, door frames, and light switches",
      "Advanced limescale removal from taps, shower screens, and basins",
      "Detailed dusting of window blinds, light fixtures, and air vents",
      "Sanitising exterior surfaces of kitchen cupboards and white goods",
      "Deep edge vacuuming along crevices and underneath reachable furniture"
    ],
    extras: [
      { id: "oven", name: "Inside Oven", description: "Deep cleaning of grease, burnt food, and racks", price: 0, priceLabel: "£30" },
      { id: "fridge", name: "Inside Fridge", description: "Detailed cleaning and disinfection of shelves and drawers", price: 0, priceLabel: "£15" },
      { id: "windows", name: "Interior Windows", description: "Wiping glass, frames, and sills from the inside", price: 0, priceLabel: "From £25" },
      { id: "carpet", name: "Carpet Deep Clean", description: "Professional hot water extraction for a single room", price: 0, priceLabel: "From £25" },
      { id: "balcony", name: "Balcony / Patio Sweep", description: "Sweeping debris and wiping handrails", price: 0 }
    ]
  },
  {
    id: "end-of-tenancy",
    name: "End of Tenancy Cleaning",
    slug: "end-of-tenancy-cleaning",
    tagline: "Cleaned to your landlord's or agent's checkout checklist.",
    description: "An agency-approved deep clean following a comprehensive checkout checklist. Designed to meet strict landlord, agent, and inventory checkout standards.",
    basePrice: 0,
    pricePerBedroom: 0,
    pricePerBathroom: 0,
    minimumCharge: 0,
    isQuoteOnly: true,
    includedScope: [
      "Deep clean of all rooms, fixtures, and internal appliances (Fridge/Freezer included!)",
      "Wiping clean all internal windows, frames, and sills",
      "Complete limescale removal and polishing of sanitaryware",
      "Deep sanitisation of all cupboards, cabinets, and drawers inside and out",
      "Wiping down all doors, frames, switches, and sockets",
      "Wall spot cleaning to remove minor scuff marks and smudges"
    ],
    extras: [
      { id: "oven", name: "Inside Oven", description: "Deep cleaning of grease, burnt food, and racks", price: 0, priceLabel: "£30" },
      { id: "carpet", name: "Carpet Deep Clean", description: "Professional hot water extraction for a single room", price: 0, priceLabel: "From £25" },
      { id: "balcony", name: "Balcony / Patio Sweep", description: "Sweeping debris and wiping handrails", price: 0 }
    ]
  },
  {
    id: "airbnb",
    name: "Airbnb & Holiday Let Cleaning",
    slug: "airbnb-cleaning",
    tagline: "Seamless turnover cleans for 5-star guest reviews.",
    description: "Specialised turnarounds tailored for holiday lets and short-term rentals. We coordinate key collection, restock essentials, inspect for damage, and present the property immaculately.",
    basePrice: 0,
    pricePerBedroom: 0,
    pricePerBathroom: 0,
    minimumCharge: 0,
    isQuoteOnly: true,
    includedScope: [
      "Sanitising all surfaces and touchpoints between guest stays",
      "Arranging fresh linens, towels, and dressing beds to hotel standards",
      "Kitchen turnaround including washing dishes, wiping microwave, and cleaning fridge",
      "Disinfecting bathrooms and styling guest toiletries and toilet rolls",
      "Conducting property damage checks and reporting left-behind items with photos",
      "Restocking guest essentials (coffee, tea, handwash, toilet rolls)",
      "Emptying all waste bins and replacing liners",
      "Vacuuming and sanitising all flooring surfaces"
    ],
    extras: [
      { id: "key-exchange", name: "Key Exchange Coordination", description: "Retrieving or dropping off keys from a secure lockbox or local point", price: 0 },
      { id: "laundry", name: "Linen & Towel Laundry Service", description: "Offsite washing, drying, and ironing of sheets and towels", price: 0 },
      { id: "oven", name: "Inside Oven", description: "Deep cleaning of grease, burnt food, and racks", price: 0, priceLabel: "£30" },
      { id: "fridge", name: "Inside Fridge", description: "Detailed cleaning and disinfection of shelves and drawers", price: 0, priceLabel: "£15" },
      { id: "windows", name: "Interior Windows", description: "Wiping glass, frames, and sills from the inside", price: 0, priceLabel: "From £25" },
      { id: "balcony", name: "Balcony / Patio Sweep", description: "Sweeping debris and wiping handrails", price: 0 }
    ]
  },
  {
    id: "commercial",
    name: "Commercial & Office Cleaning",
    slug: "commercial-cleaning",
    tagline: "An immaculate workplace that reflects your standards.",
    description: "Tailored cleaning protocols for offices, retail units, and gyms. We maintain a healthy, sanitized environment for your team and clients, scheduled to suit your operations.",
    basePrice: 0,
    pricePerBedroom: 0,
    pricePerBathroom: 0,
    minimumCharge: 0,
    isQuoteOnly: true,
    includedScope: [
      "Sanitising desks, keyboards, phones, and high-frequency touchpoints",
      "Disinfecting staff kitchens, breakrooms, and office washrooms",
      "Emptying desk bins and managing recycling sorting",
      "Vacuuming and mopping main office areas, walkways, and receptions",
      "Polishing entrance doors, glass partitions, and waiting areas",
      "Flexible, non-disruptive scheduling (early morning, evening, or weekend)"
    ],
    extras: []
  },
  {
    id: "custom",
    name: "Custom / Other Cleaning",
    slug: "custom-cleaning",
    tagline: "Bespoke cleaning tailored to your unique requirements.",
    description: "Need post-builder cleaning, carpet deep clean, window washing, or a custom checklist? Let us know what you need and we will prepare a personalised quote.",
    basePrice: 0,
    pricePerBedroom: 0,
    pricePerBathroom: 0,
    minimumCharge: 0,
    isQuoteOnly: true,
    includedScope: [
      "Fully customisable cleaning checklist based on your instructions",
      "Flexible scheduling options tailored to your availability",
      "Eco-friendly or standard professional products as requested",
      "Perfect for unique cleaning jobs, post-event cleanups, or builder cleanings"
    ],
    extras: []
  }
];
