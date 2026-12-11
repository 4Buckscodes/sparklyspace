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
        a: "Yes. Our base is in Pokesdown, so Boscombe, Southbourne and the rest of BH1 to BH11 are on our doorstep. Give us your address when you request a quote and we will confirm.",
      },
      {
        q: "I'm renting in Winton or Charminster. Can you do my checkout clean?",
        a: "Yes. Send us your landlord's or letting agent's checklist with your quote request and we clean to it, room by room, for rentals across Bournemouth.",
      },
      {
        q: "Can you turn over a holiday let near the seafront between guests?",
        a: "Yes. Between-guest turnovers include fresh linen, restocking and a damage check with photos, for holiday lets near the town centre, Boscombe and across Bournemouth.",
      },
      {
        q: "Is a deep clean worth booking before regular visits start?",
        a: "For many Bournemouth homes, yes. It deals with limescale, skirting boards, door frames and switches first, so regular cleans after that only need to maintain the result.",
      },
      {
        q: "Do you clean shops, gyms and offices in the town centre?",
        a: "Yes. We clean offices, retail units and gyms in Bournemouth, in early mornings, evenings or weekends if that suits your opening hours. Builders cleans are quoted to the job.",
      },
      {
        q: "How do I get a quote for a Bournemouth property?",
        a: "Use the quote form with your postcode, the type of clean and the size of the property. Photos help for builders cleans and heavily soiled homes, and we reply with a price to confirm.",
      },
      {
        q: "Do I need to be at home during the clean?",
        a: "No. Many of our Bournemouth customers arrange key access or a safe place for keys, and you can tell us about any rooms to avoid when you book.",
      },
    ],
    localIntro:
      "Sparkly Space is a local cleaning company, based in Pokesdown, Bournemouth, and serving homes, rentals and businesses across Bournemouth (BH1 to BH11). Whether you need regular house cleaning in Winton, a deep clean in Westbourne or an end of tenancy clean in Charminster, here is what we offer.",
    localServices: [
      {
        serviceSlug: "residential-cleaning",
        heading: "House cleaning in Bournemouth",
        text: "Bournemouth homes range from terraces in Winton and Springbourne to larger houses in Westbourne and Southbourne. Weekly or fortnightly visits follow a set checklist for kitchens, bathrooms, floors and dusting, so the same standard turns up every time.",
        guideSlug: "what-affects-the-price-of-a-home-clean",
      },
      {
        serviceSlug: "deep-cleaning",
        heading: "Deep cleaning in Bournemouth",
        text: "Deep cleaning services in Bournemouth start from a simple idea: do the jobs the weekly clean never reaches. Think limescale, skirting boards, door frames and switches, with the oven, fridge and windows available as add-ons.",
        guideSlug: "how-often-to-deep-clean-a-house",
      },
      {
        serviceSlug: "end-of-tenancy-cleaning",
        heading: "End of tenancy cleaning in Bournemouth",
        text: "Student lets around Boscombe and Charminster, family rentals in Kinson, flats near the centre: whatever you are leaving, we work from your agent's checkout list. Send it over with your quote request and we clean to it.",
        guideSlug: "what-letting-agents-check-at-checkout",
      },
      {
        serviceSlug: "airbnb-cleaning",
        heading: "Holiday let and Airbnb cleaning in Bournemouth",
        text: "Short stays near the seafront and town centre turn over fast. Our team resets the property between guests with fresh linen, restocking and a photographed damage check, and can handle key exchange and laundry.",
        guideSlug: "holiday-let-cleaning-diy-or-hire",
      },
      {
        serviceSlug: "commercial-cleaning",
        heading: "Office cleaning in Bournemouth",
        text: "Offices, shops and gyms in Bournemouth are cleaned around your day, whether that means before you open, after you close or at weekends. A scheduled routine keeps shared areas, floors and washrooms consistent.",
        guideSlug: "office-cleaning-checklist",
      },
      {
        serviceSlug: "custom-cleaning",
        heading: "Builders clean and carpet cleaning in Bournemouth",
        text: "After renovation dust or a tired carpet, we quote the job to its size and condition. Send photos of the room and we will plan the right team and equipment.",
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
        a: "Yes. We cover Poole from Sandbanks and Canford Cliffs round to Parkstone, Broadstone and Hamworthy, across BH12 to BH18. Give us your address when you request a quote and we will confirm.",
      },
      {
        q: "We are moving out of a rental in Broadstone. Can you do the final clean?",
        a: "Yes. Share your landlord's or agent's checkout checklist when you ask for a quote and we clean to it, so the property is ready for inspection.",
      },
      {
        q: "Can you look after a holiday let near the harbour or the beach?",
        a: "Yes. Poole holiday lets get a full turnover between guests: fresh linen, restocking and a damage check with photos. Key exchange and laundry can be added.",
      },
      {
        q: "What does a deep clean in Poole include?",
        a: "It covers the detail a routine visit skips, such as limescale, skirting boards, door frames and switches. Oven, fridge and carpet cleaning can be added to the same booking.",
      },
      {
        q: "Do you clean offices on the Poole trading estates and quay?",
        a: "Yes. We clean offices, retail units and gyms in Poole, outside working hours if you prefer. After-builders cleans are quoted once we know the size of the job.",
      },
      {
        q: "Where do I start if I want a price for my Poole home?",
        a: "Fill in the quote form with your postcode and the kind of clean you need. We come back with a price, and photos help if the property needs more than a standard visit.",
      },
      {
        q: "Is someone expected to be in when the cleaners arrive?",
        a: "Not necessarily. You can arrange key access ahead of time and tell us which rooms need extra attention or should be left alone.",
      },
    ],
    localIntro:
      "Sparkly Space is a local cleaning company, based in Pokesdown, Bournemouth, and serving homes, rentals and businesses across Poole (BH12 to BH18). Whether you need regular house cleaning in Parkstone, a holiday let turnover near Sandbanks or an end of tenancy clean in Broadstone, here is what we offer.",
    localServices: [
      {
        serviceSlug: "residential-cleaning",
        heading: "House cleaning in Poole",
        text: "From Parkstone and Canford Cliffs to Broadstone, Branksome and Hamworthy, we keep Poole homes on a regular cycle. Each visit works through kitchens, bathrooms, floors and dusting, weekly or fortnightly, at times that fit your week.",
        guideSlug: "what-affects-the-price-of-a-home-clean",
      },
      {
        serviceSlug: "deep-cleaning",
        heading: "Deep cleaning in Poole",
        text: "A deep clean suits Poole homes that need a fresh start, whether after a busy season or before moving into regular care. We tackle limescale, skirting boards, door frames and switches, and can add the oven, fridge and windows.",
        guideSlug: "how-often-to-deep-clean-a-house",
      },
      {
        serviceSlug: "end-of-tenancy-cleaning",
        heading: "End of tenancy cleaning in Poole",
        text: "Moving out of a flat in Hamworthy or a house in Canford Heath? Tell us what your agent will inspect and we clean to that list, covering kitchens, bathrooms, floors and the details checked at checkout.",
        guideSlug: "what-letting-agents-check-at-checkout",
      },
      {
        serviceSlug: "airbnb-cleaning",
        heading: "Holiday let and Airbnb cleaning in Poole",
        text: "Coastal lets around Sandbanks, Canford Cliffs and Poole Old Town need a quick, reliable reset between stays. We change linen, restock essentials and photograph any damage so you know the state of the property.",
        guideSlug: "holiday-let-cleaning-diy-or-hire",
      },
      {
        serviceSlug: "commercial-cleaning",
        heading: "Office cleaning in Poole",
        text: "For Poole offices, retail units and gyms, we set a cleaning schedule that avoids your working hours. Early starts, evenings and weekends are all possible.",
        guideSlug: "office-cleaning-checklist",
      },
      {
        serviceSlug: "custom-cleaning",
        heading: "Builders clean and carpet cleaning in Poole",
        text: "Finished an extension or refit? We clear builders dust and deep clean carpets, with the price based on the size and condition of the space. A few photos help us prepare.",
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
        a: "Yes. We cover Christchurch from Highcliffe and Mudeford to Somerford, Burton and the town centre, all within BH23. Give us your address when you request a quote and we will confirm.",
      },
      {
        q: "Can you do a checkout clean for a rental in Purewell or Stanpit?",
        a: "Yes. Tenants, landlords and letting agents can book a checkout clean. Send the inspection checklist with your quote request and we work through it.",
      },
      {
        q: "Do you turn over coastal holiday lets near Mudeford and Highcliffe?",
        a: "Yes. Between guests we replace linen, restock essentials and check for damage, with photos. Key exchange and laundry are optional extras.",
      },
      {
        q: "When should a Christchurch home have a deep clean?",
        a: "A deep clean makes sense before you start regular visits, after a long gap, or ahead of a big occasion. It covers limescale, skirting boards, door frames and switches.",
      },
      {
        q: "Can you clean small businesses in Christchurch town centre?",
        a: "Yes. Offices, shops and gyms in Christchurch are cleaned outside trading hours if you prefer. Post-builder cleans are priced to the size of the job.",
      },
      {
        q: "How quickly can I find out the price?",
        a: "Send the quote form with your postcode, the clean you need and a rough property size. We reply with a price, and photos help for builders cleans.",
      },
      {
        q: "Can I leave a key rather than staying in?",
        a: "Yes. Plenty of customers arrange key access in advance, and you can let us know about any areas to skip or focus on.",
      },
    ],
    localIntro:
      "Sparkly Space is a local cleaning company, based in Pokesdown, Bournemouth, and serving homes, rentals and businesses across Christchurch (BH23). Whether you need regular house cleaning in Somerford, a holiday let turnover in Highcliffe or an end of tenancy clean in Burton, here is what we offer.",
    localServices: [
      {
        serviceSlug: "residential-cleaning",
        heading: "House cleaning in Christchurch",
        text: "Whether it is a bungalow in Somerford, a family home in Burton or a house near the harbour at Mudeford, our regular visits keep Christchurch homes tidy. We follow a checklist for kitchens, bathrooms, floors and dusting.",
        guideSlug: "what-affects-the-price-of-a-home-clean",
      },
      {
        serviceSlug: "deep-cleaning",
        heading: "Deep cleaning in Christchurch",
        text: "Salt air and sandy feet from the coast leave their mark. A deep clean in Christchurch reaches limescale, skirting boards, door frames and switches that regular tidying misses, with the oven, fridge and windows available too.",
        guideSlug: "how-often-to-deep-clean-a-house",
      },
      {
        serviceSlug: "end-of-tenancy-cleaning",
        heading: "End of tenancy cleaning in Christchurch",
        text: "Tenants, landlords and letting agents in Christchurch can book a checkout clean for rentals in Purewell, Stanpit, Burton and beyond. We follow your inspection checklist, so send it over when you request a quote.",
        guideSlug: "what-letting-agents-check-at-checkout",
      },
      {
        serviceSlug: "airbnb-cleaning",
        heading: "Holiday let and Airbnb cleaning in Christchurch",
        text: "Visitors come for the harbour and the coast at Highcliffe and Mudeford, and each stay needs a proper reset. We handle linen, restocking and a photographed damage check, with key exchange and laundry on request.",
        guideSlug: "holiday-let-cleaning-diy-or-hire",
      },
      {
        serviceSlug: "commercial-cleaning",
        heading: "Office cleaning in Christchurch",
        text: "Small offices, shops and gyms in Christchurch are cleaned to a set routine, early, late or at weekends, so trading and working hours stay undisturbed.",
        guideSlug: "office-cleaning-checklist",
      },
      {
        serviceSlug: "custom-cleaning",
        heading: "Builders clean and carpet cleaning in Christchurch",
        text: "Renovation leftovers or tired carpets in a Christchurch home are quoted according to the size and condition of the job. Sending photos helps us bring the right team.",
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
