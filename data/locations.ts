export interface LocationArea {
  slug: string;
  name: string;
  /** Short H1-friendly label, e.g. "Bournemouth". */
  headline: string;
  /** Postcode districts genuinely covered for this town (aligned with lib/postcode.ts). */
  postcodes: string[];
  /** Real neighbourhoods within the town — used for on-page local relevance, no claims attached. */
  neighbourhoods: string[];
  geo: { latitude: number; longitude: number };
  intro: string;
  /** Short paragraph for the "Areas We Cover" section that names the neighbourhoods in running text. */
  areaIntro: string;
  /** Town-specific questions, shown above the general FAQ and emitted as FAQPage schema. */
  faqs: { q: string; a: string }[];
  /** Opening paragraph for the "Cleaners in {town}" section. */
  localIntro: string;
  /** One short block per service, written for this town, so each town page reads as its own page. */
  localServices: LocalServiceNote[];
  metaDescription: string;
}

export interface LocalServiceNote {
  /** Slug of the service page this block links to. */
  serviceSlug: string;
  heading: string;
  text: string;
  /** Optional guide to link under the block. */
  guideSlug?: string;
}

export const locations: LocationArea[] = [
  {
    slug: "bournemouth",
    name: "Bournemouth",
    headline: "Bournemouth",
    postcodes: ["BH1", "BH2", "BH3", "BH4", "BH5", "BH6", "BH7", "BH8", "BH9", "BH10", "BH11"],
    neighbourhoods: [
      "Town Centre",
      "Boscombe",
      "Southbourne",
      "Winton",
      "Charminster",
      "Westbourne",
      "Springbourne",
      "Pokesdown",
      "Kinson",
      "Throop",
      "Iford",
    ],
    geo: { latitude: 50.7192, longitude: -1.8808 },
    intro:
      "Sparkly Space is a local cleaning team serving homes and businesses across Bournemouth. From regular residential cleans in Winton and Charminster to end of tenancy and Airbnb turnarounds near the town centre and Boscombe, we cover the full BH1–BH11 area with vetted, fully insured cleaners.",
    areaIntro:
      "Looking for a cleaner in Bournemouth? We clean homes, rentals and workplaces in Boscombe, Southbourne, Winton, Charminster, Westbourne, Springbourne, Pokesdown, Kinson, Throop, Iford and the town centre. Choose regular home cleaning, a deep clean, end of tenancy cleaning or an Airbnb turnover.",
    faqs: [
      {
        q: "Do you clean in Boscombe, Southbourne and Pokesdown?",
        a: "Yes. We cover all of Bournemouth, including Boscombe, Southbourne, Pokesdown and the town centre, across postcodes BH1 to BH11. Give us your address when you request a quote and we will confirm.",
      },
      {
        q: "Can you do end of tenancy cleaning in Bournemouth?",
        a: "Yes. We clean to your landlord's or letting agent's checkout checklist across Bournemouth, including Winton, Charminster and Westbourne. Send the checklist with your quote request.",
      },
      {
        q: "Do you clean holiday lets and Airbnbs in Bournemouth?",
        a: "Yes. Turnovers between guests, with linen, restocking and a damage check, are available across Bournemouth, including near the town centre and Boscombe.",
      },
      {
        q: "Do you offer deep cleaning in Bournemouth?",
        a: "Yes. Our deep clean covers limescale, skirting boards, door frames, switches and the edges of every room across Bournemouth. Inside the oven, inside the fridge and a carpet deep clean can be added.",
      },
      {
        q: "Can you clean offices or after builders in Bournemouth?",
        a: "Yes. We clean offices, retail units and gyms in Bournemouth, outside working hours if you prefer, and offer post-builder cleaning quoted to the size and condition of the job.",
      },
    ],
    localIntro:
      "Sparkly Space is a local cleaning company, based in Pokesdown, Bournemouth, and serving homes, rentals and businesses across Bournemouth (BH1 to BH11). Whether you need regular house cleaning in Winton, a deep clean in Westbourne or an end of tenancy clean in Charminster, here is what we offer.",
    localServices: [
      {
        serviceSlug: "residential-cleaning",
        heading: "House cleaning in Bournemouth",
        text: "Regular weekly or fortnightly cleans for homes in Winton, Charminster, Westbourne, Southbourne and Pokesdown and across BH1 to BH11. We work through a checklist covering kitchens, bathrooms, floors and dusting, so your home stays on top of itself and you get your evenings and weekends back.",
        guideSlug: "what-affects-the-price-of-a-home-clean",
      },
      {
        serviceSlug: "deep-cleaning",
        heading: "Deep cleaning in Bournemouth",
        text: "A thorough top-to-bottom clean for the jobs a routine visit misses: limescale, skirting boards, door frames, switches and the edges of every room. It is a good first booking for a Bournemouth home before you move to regular visits, and can include the oven, fridge and windows.",
        guideSlug: "how-often-to-deep-clean-a-house",
      },
      {
        serviceSlug: "end-of-tenancy-cleaning",
        heading: "End of tenancy cleaning in Bournemouth",
        text: "For tenants, landlords and letting agents moving out of rentals in Bournemouth, including Winton, Charminster and Westbourne. We clean to your landlord's or agent's checkout checklist, so send it with your quote request.",
        guideSlug: "what-letting-agents-check-at-checkout",
      },
      {
        serviceSlug: "airbnb-cleaning",
        heading: "Holiday let and Airbnb cleaning in Bournemouth",
        text: "Turnover cleans between guests for holiday lets near the town centre and Boscombe and across BH1 to BH11: fresh linen and towels, restocking, and a damage check with photos. Key exchange and linen laundry can be added.",
        guideSlug: "holiday-let-cleaning-diy-or-hire",
      },
      {
        serviceSlug: "commercial-cleaning",
        heading: "Office cleaning in Bournemouth",
        text: "Scheduled cleaning for offices, retail units and gyms in Bournemouth, in early mornings, evenings or weekends so it does not disturb your business.",
        guideSlug: "office-cleaning-checklist",
      },
      {
        serviceSlug: "custom-cleaning",
        heading: "Builders clean and carpet cleaning in Bournemouth",
        text: "Post-builder cleaning and carpet deep cleans for Bournemouth homes, quoted to the size and condition of the job. Photos help us prepare the right team.",
        guideSlug: "end-of-tenancy-carpet-cleaning",
      },
    ],
    metaDescription:
      "Professional cleaning in Bournemouth (BH1–BH11): home, deep, end of tenancy, Airbnb and office cleaning by vetted, insured cleaners. Request a quote.",
  },
  {
    slug: "poole",
    name: "Poole",
    headline: "Poole",
    postcodes: ["BH12", "BH13", "BH14", "BH15", "BH16", "BH17", "BH18"],
    neighbourhoods: [
      "Poole Old Town",
      "Parkstone",
      "Canford Cliffs",
      "Sandbanks",
      "Branksome",
      "Broadstone",
      "Hamworthy",
      "Oakdale",
      "Creekmoor",
      "Canford Heath",
      "Lilliput",
    ],
    geo: { latitude: 50.715, longitude: -1.9872 },
    intro:
      "Sparkly Space provides trusted cleaning services throughout Poole. Whether it's a weekly home clean in Parkstone, a holiday-let turnaround near Sandbanks and Canford Cliffs, or a deposit-focused end of tenancy clean in Broadstone, our insured local team covers the BH12–BH18 postcodes.",
    areaIntro:
      "Looking for a cleaner in Poole? We clean homes, rentals and workplaces in Poole Old Town, Parkstone, Canford Cliffs, Sandbanks, Branksome, Broadstone, Hamworthy, Oakdale, Creekmoor, Canford Heath and Lilliput. Choose regular home cleaning, a deep clean, end of tenancy cleaning or an Airbnb turnover.",
    faqs: [
      {
        q: "Do you clean in Sandbanks, Canford Cliffs and Parkstone?",
        a: "Yes. We cover all of Poole, including Sandbanks, Canford Cliffs, Parkstone and Poole Old Town, across postcodes BH12 to BH18. Give us your address when you request a quote and we will confirm.",
      },
      {
        q: "Can you do end of tenancy cleaning in Poole?",
        a: "Yes. We clean to your landlord's or letting agent's checkout checklist across Poole, including Broadstone, Hamworthy and Canford Heath. Send the checklist with your quote request.",
      },
      {
        q: "Do you clean holiday lets and Airbnbs in Poole?",
        a: "Yes. Turnovers between guests, with linen, restocking and a damage check, are available across Poole, including near Sandbanks and Canford Cliffs.",
      },
      {
        q: "Do you offer deep cleaning in Poole?",
        a: "Yes. Our deep clean covers limescale, skirting boards, door frames, switches and the edges of every room across Poole. Inside the oven, inside the fridge and a carpet deep clean can be added.",
      },
      {
        q: "Can you clean offices or after builders in Poole?",
        a: "Yes. We clean offices, retail units and gyms in Poole, outside working hours if you prefer, and offer post-builder cleaning quoted to the size and condition of the job.",
      },
    ],
    localIntro:
      "Sparkly Space is a local cleaning company, based in Pokesdown, Bournemouth, and serving homes, rentals and businesses across Poole (BH12 to BH18). Whether you need regular house cleaning in Parkstone, a holiday let turnover near Sandbanks or an end of tenancy clean in Broadstone, here is what we offer.",
    localServices: [
      {
        serviceSlug: "residential-cleaning",
        heading: "House cleaning in Poole",
        text: "Regular weekly or fortnightly cleans for homes in Parkstone, Canford Cliffs, Broadstone, Branksome and Hamworthy and across BH12 to BH18. We work through a checklist covering kitchens, bathrooms, floors and dusting, so your home stays on top of itself and you get your evenings and weekends back.",
        guideSlug: "what-affects-the-price-of-a-home-clean",
      },
      {
        serviceSlug: "deep-cleaning",
        heading: "Deep cleaning in Poole",
        text: "A thorough top-to-bottom clean for the jobs a routine visit misses: limescale, skirting boards, door frames, switches and the edges of every room. It is a good first booking for a Poole home before you move to regular visits, and can include the oven, fridge and windows.",
        guideSlug: "how-often-to-deep-clean-a-house",
      },
      {
        serviceSlug: "end-of-tenancy-cleaning",
        heading: "End of tenancy cleaning in Poole",
        text: "For tenants, landlords and letting agents moving out of rentals in Poole, including Broadstone, Hamworthy and Canford Heath. We clean to your landlord's or agent's checkout checklist, so send it with your quote request.",
        guideSlug: "what-letting-agents-check-at-checkout",
      },
      {
        serviceSlug: "airbnb-cleaning",
        heading: "Holiday let and Airbnb cleaning in Poole",
        text: "Turnover cleans between guests for holiday lets near Sandbanks and Canford Cliffs and across BH12 to BH18: fresh linen and towels, restocking, and a damage check with photos. Key exchange and linen laundry can be added.",
        guideSlug: "holiday-let-cleaning-diy-or-hire",
      },
      {
        serviceSlug: "commercial-cleaning",
        heading: "Office cleaning in Poole",
        text: "Scheduled cleaning for offices, retail units and gyms in Poole, in early mornings, evenings or weekends so it does not disturb your business.",
        guideSlug: "office-cleaning-checklist",
      },
      {
        serviceSlug: "custom-cleaning",
        heading: "Builders clean and carpet cleaning in Poole",
        text: "Post-builder cleaning and carpet deep cleans for Poole homes, quoted to the size and condition of the job. Photos help us prepare the right team.",
        guideSlug: "end-of-tenancy-carpet-cleaning",
      },
    ],
    metaDescription:
      "Professional cleaning in Poole (BH12–BH18): home, deep, end of tenancy, Airbnb and office cleaning by vetted, insured cleaners. Request a quote.",
  },
  {
    slug: "christchurch",
    name: "Christchurch",
    headline: "Christchurch",
    postcodes: ["BH23"],
    neighbourhoods: [
      "Town Centre",
      "Highcliffe",
      "Mudeford",
      "Burton",
      "Somerford",
      "Jumpers Common",
      "Purewell",
      "Stanpit",
      "Friars Cliff",
    ],
    geo: { latitude: 50.7352, longitude: -1.7797 },
    intro:
      "Sparkly Space keeps homes and holiday lets spotless across Christchurch. From coastal short-term rentals in Highcliffe and Mudeford to regular household cleans in Somerford and Burton, our vetted, fully insured cleaners serve the BH23 area with flexible scheduling.",
    areaIntro:
      "Looking for a cleaner in Christchurch? We clean homes, rentals and workplaces in Highcliffe, Mudeford, Burton, Somerford, Jumpers Common, Purewell, Stanpit, Friars Cliff and the town centre. Choose regular home cleaning, a deep clean, end of tenancy cleaning or an Airbnb turnover.",
    faqs: [
      {
        q: "Do you clean in Highcliffe, Mudeford and Somerford?",
        a: "Yes. We cover all of Christchurch, including Highcliffe, Mudeford, Somerford and the town centre, in postcode BH23. Give us your address when you request a quote and we will confirm.",
      },
      {
        q: "Can you do end of tenancy cleaning in Christchurch?",
        a: "Yes. We clean to your landlord's or letting agent's checkout checklist across Christchurch, including Burton, Purewell and Stanpit. Send the checklist with your quote request.",
      },
      {
        q: "Do you clean holiday lets and Airbnbs in Christchurch?",
        a: "Yes. Turnovers between guests, with linen, restocking and a damage check, are available across Christchurch, including coastal rentals in Highcliffe and Mudeford.",
      },
      {
        q: "Do you offer deep cleaning in Christchurch?",
        a: "Yes. Our deep clean covers limescale, skirting boards, door frames, switches and the edges of every room across Christchurch. Inside the oven, inside the fridge and a carpet deep clean can be added.",
      },
      {
        q: "Can you clean offices or after builders in Christchurch?",
        a: "Yes. We clean offices, retail units and gyms in Christchurch, outside working hours if you prefer, and offer post-builder cleaning quoted to the size and condition of the job.",
      },
    ],
    localIntro:
      "Sparkly Space is a local cleaning company, based in Pokesdown, Bournemouth, and serving homes, rentals and businesses across Christchurch (BH23). Whether you need regular house cleaning in Somerford, a holiday let turnover in Highcliffe or an end of tenancy clean in Burton, here is what we offer.",
    localServices: [
      {
        serviceSlug: "residential-cleaning",
        heading: "House cleaning in Christchurch",
        text: "Regular weekly or fortnightly cleans for homes in Highcliffe, Mudeford, Somerford and Burton and across BH23. We work through a checklist covering kitchens, bathrooms, floors and dusting, so your home stays on top of itself and you get your evenings and weekends back.",
        guideSlug: "what-affects-the-price-of-a-home-clean",
      },
      {
        serviceSlug: "deep-cleaning",
        heading: "Deep cleaning in Christchurch",
        text: "A thorough top-to-bottom clean for the jobs a routine visit misses: limescale, skirting boards, door frames, switches and the edges of every room. It is a good first booking for a Christchurch home before you move to regular visits, and can include the oven, fridge and windows.",
        guideSlug: "how-often-to-deep-clean-a-house",
      },
      {
        serviceSlug: "end-of-tenancy-cleaning",
        heading: "End of tenancy cleaning in Christchurch",
        text: "For tenants, landlords and letting agents moving out of rentals in Christchurch, including Purewell, Stanpit and Burton. We clean to your landlord's or agent's checkout checklist, so send it with your quote request.",
        guideSlug: "what-letting-agents-check-at-checkout",
      },
      {
        serviceSlug: "airbnb-cleaning",
        heading: "Holiday let and Airbnb cleaning in Christchurch",
        text: "Turnover cleans between guests for holiday lets in Highcliffe and Mudeford and across BH23: fresh linen and towels, restocking, and a damage check with photos. Key exchange and linen laundry can be added.",
        guideSlug: "holiday-let-cleaning-diy-or-hire",
      },
      {
        serviceSlug: "commercial-cleaning",
        heading: "Office cleaning in Christchurch",
        text: "Scheduled cleaning for offices, retail units and gyms in Christchurch, in early mornings, evenings or weekends so it does not disturb your business.",
        guideSlug: "office-cleaning-checklist",
      },
      {
        serviceSlug: "custom-cleaning",
        heading: "Builders clean and carpet cleaning in Christchurch",
        text: "Post-builder cleaning and carpet deep cleans for Christchurch homes, quoted to the size and condition of the job. Photos help us prepare the right team.",
        guideSlug: "end-of-tenancy-carpet-cleaning",
      },
    ],
    metaDescription:
      "Professional cleaning in Christchurch (BH23): home, deep, end of tenancy, Airbnb and office cleaning by vetted, insured cleaners. Request a quote.",
  },
];

export function getLocation(slug: string): LocationArea | undefined {
  return locations.find((l) => l.slug === slug);
}
