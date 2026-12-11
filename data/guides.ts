export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface Guide {
  slug: string;
  title: string;
  /** Used for <title> and the guide card. */
  shortTitle: string;
  metaDescription: string;
  excerpt: string;
  readMinutes: number;
  /** ISO date the guide was last reviewed. */
  updated: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  /** Service page this guide links through to. */
  serviceSlug: string;
  serviceLabel: string;
  /** Other service pages that should also link to this guide. */
  alsoServiceSlugs?: string[];
  /** Guides to link at the end of this one. Defaults to the first three other guides. */
  relatedSlugs?: string[];
}

export const guides: Guide[] = [
  {
    slug: "end-of-tenancy-cleaning-checklist",
    title: "End of Tenancy Cleaning Checklist for Bournemouth, Poole & Christchurch",
    shortTitle: "End of Tenancy Cleaning Checklist",
    metaDescription:
      "A room-by-room end of tenancy cleaning checklist for tenants and landlords in Bournemouth, Poole and Christchurch. Leave the property ready for checkout.",
    excerpt:
      "A room-by-room checklist covering kitchen, bathroom, bedrooms and living areas, so nothing is missed at checkout.",
    readMinutes: 5,
    updated: "2026-11-28",
    intro:
      "At the end of a tenancy the property is normally expected to be returned in the same standard of cleanliness as when you moved in, allowing for normal wear and tear. Letting agents and landlords usually compare it against the original inventory. This checklist covers the areas that are most often marked down, room by room.",
    sections: [
      {
        heading: "Kitchen",
        bullets: [
          "Inside and outside of the oven, hob, grill and extractor hood, including racks and trays",
          "Inside the fridge and freezer: defrost, empty, wipe down and leave doors ajar",
          "Cupboards and drawers wiped inside and out",
          "Sink, taps and drainer descaled and polished",
          "Dishwasher and washing machine filters and door seals cleaned",
          "Splashbacks, worktops and tiles degreased",
          "Floor swept and mopped, including under movable appliances where possible",
        ],
      },
      {
        heading: "Bathrooms and toilets",
        bullets: [
          "Limescale removed from taps, shower screen, shower head and tiles",
          "Toilet cleaned inside, outside and around the base and hinges",
          "Bath, basin and sanitaryware polished",
          "Grout and silicone seals wiped, with any mould treated",
          "Mirrors, cabinets and extractor fan covers cleaned",
        ],
      },
      {
        heading: "Bedrooms and living areas",
        bullets: [
          "Skirting boards, window sills, door frames and light switches wiped",
          "Wardrobes and shelves emptied and wiped inside",
          "Marks and scuffs spot cleaned from walls where it can be done without damaging the paint",
          "Internal windows and frames cleaned",
          "Carpets vacuumed. Hard floors swept and mopped",
          "Radiators wiped, including behind and between the fins",
        ],
      },
      {
        heading: "Often forgotten",
        bullets: [
          "Cobwebs from ceilings and corners",
          "Inside the oven door glass",
          "Balcony, patio or entrance area swept",
          "Bins emptied and bin area left tidy",
          "Light fittings and lampshades dusted",
        ],
      },
      {
        heading: "Carpets and stains",
        paragraphs: [
          "Some agreements ask for the carpets to be professionally cleaned at the end of the tenancy. Check your tenancy agreement and inventory. If it is required, keep the receipt, as agents often ask to see it.",
        ],
      },
      {
        heading: "Do it yourself or hire a professional?",
        paragraphs: [
          "Doing it yourself is possible, but it usually takes a full day for an average home and the oven, limescale and skirting boards are the areas people struggle with most. A professional team works from a set checklist and brings its own equipment and products.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does an end of tenancy clean include?",
        a: "It is a deep clean of the whole property: kitchen and appliances, bathrooms, bedrooms, living areas, internal windows, skirting boards, doors and switches. The checklist above shows the usual scope.",
      },
      {
        q: "Does the oven have to be cleaned?",
        a: "Yes. The oven, hob and extractor are among the first things checked at checkout, and grease or burnt-on food is a common reason for a deduction.",
      },
      {
        q: "Do I need to clean the carpets?",
        a: "Check your tenancy agreement. Some require professional carpet cleaning. Others only ask for the carpets to be vacuumed and free of stains.",
      },
      {
        q: "When should I book the clean?",
        a: "Ideally after your belongings are out and before the final inspection, so the property is clean on the day it is checked.",
      },
    ],
    serviceSlug: "end-of-tenancy-cleaning",
    serviceLabel: "End of Tenancy Cleaning",
  },
  {
    slug: "get-your-tenancy-deposit-back",
    title: "How to Get Your Tenancy Deposit Back: A Cleaning Guide for Tenants",
    shortTitle: "Getting Your Tenancy Deposit Back",
    metaDescription:
      "Practical steps tenants can take to protect their deposit at the end of a tenancy, including what 'fair wear and tear' means and how cleaning fits in.",
    excerpt:
      "What landlords can and cannot deduct for, how cleaning affects your deposit, and the steps that help you protect it.",
    readMinutes: 4,
    updated: "2026-11-28",
    intro:
      "Cleaning is one of the most common reasons for deposit disputes at the end of a tenancy. This guide explains the basics in plain terms. It is general information and not legal advice, so check your own tenancy agreement and your deposit scheme's guidance for your situation.",
    sections: [
      {
        heading: "Where your deposit is held",
        paragraphs: [
          "In England, a landlord or agent who takes a deposit for an assured shorthold tenancy must protect it in a government-approved deposit protection scheme. You should have been told which scheme holds yours. If a dispute arises, that scheme's dispute process is how it is settled.",
        ],
      },
      {
        heading: "What 'fair wear and tear' means",
        paragraphs: [
          "Landlords cannot normally deduct for ordinary ageing from everyday living, such as lightly worn carpet or faded paint. They can claim for damage beyond that, and for cleaning needed to return the property to the standard recorded at the start of the tenancy.",
        ],
      },
      {
        heading: "Steps that help protect your deposit",
        bullets: [
          "Find your check-in inventory and compare it with the property as it stands now",
          "Clean to that standard: oven, bathrooms, limescale, skirting boards and windows are the usual problem areas",
          "Take dated photos or a short video of every room once cleaning is done",
          "Keep receipts for any professional cleaning or carpet cleaning",
          "Return all keys and agree the handover date in writing",
          "Attend the check-out inspection if you can",
        ],
      },
      {
        heading: "If the landlord proposes a deduction",
        paragraphs: [
          "Ask for the reasons and the evidence in writing. If you disagree, use the free dispute service offered by the deposit scheme that holds your money. Your dated photos and any cleaning receipts are your best evidence.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a landlord keep my deposit for cleaning?",
        a: "They can make a fair deduction if the property is left less clean than the inventory shows at the start of the tenancy, and they should be able to evidence it. They cannot deduct for ordinary wear and tear.",
      },
      {
        q: "Is a professional clean required?",
        a: "Not always. It depends on your tenancy agreement. A professional clean to an agent's checklist is a common way to reduce the risk of a dispute.",
      },
      {
        q: "What evidence should I keep?",
        a: "Your check-in inventory, dated photos or video taken after cleaning, and receipts for any professional cleaning.",
      },
    ],
    serviceSlug: "end-of-tenancy-cleaning",
    serviceLabel: "End of Tenancy Cleaning",
  },
  {
    slug: "deep-cleaning-vs-regular-cleaning",
    title: "Deep Cleaning vs Regular Cleaning: What's the Difference?",
    shortTitle: "Deep Cleaning vs Regular Cleaning",
    metaDescription:
      "Not sure whether you need a deep clean or a regular clean? Here is the difference, what each covers and when a deep clean is worth booking.",
    excerpt:
      "What each type of clean covers, how often you need them, and the signs it is time for a deep clean.",
    readMinutes: 3,
    updated: "2026-11-28",
    intro:
      "A regular clean keeps a home tidy week to week. A deep clean resets it, reaching the places a routine visit does not. Most households need both at different times.",
    sections: [
      {
        heading: "What a regular clean covers",
        bullets: [
          "Dusting and wiping surfaces",
          "Vacuuming and mopping floors",
          "Kitchen worktops, hob and sink",
          "Bathroom sink, toilet, bath and shower",
          "Emptying bins and general tidying",
        ],
      },
      {
        heading: "What a deep clean adds",
        bullets: [
          "Limescale and soap scum removal in bathrooms",
          "Inside of the oven, fridge, microwave and cupboards",
          "Skirting boards, doors, frames, switches and sockets",
          "Window sills, frames and internal glass",
          "Behind and under furniture and appliances where accessible",
          "Built-up grease and grime in the kitchen",
        ],
      },
      {
        heading: "When a deep clean is worth booking",
        bullets: [
          "You are starting with a new cleaner or cleaning service",
          "You have just moved in, or before you move out",
          "After building work, illness, or a busy few months",
          "Once or twice a year, as a seasonal reset",
          "Before hosting guests or marketing a property",
        ],
      },
      {
        heading: "A simple approach",
        paragraphs: [
          "Many customers book one deep clean to bring the home up to standard, then move to a weekly or fortnightly regular clean to keep it there.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I have a deep clean?",
        a: "Once or twice a year suits most homes, plus after any major event such as moving or building work.",
      },
      {
        q: "Is a deep clean more expensive?",
        a: "It takes longer and covers more, so it is usually priced higher than a single regular visit. Pricing depends on the size and condition of the property, so we quote for each home.",
      },
      {
        q: "Do I need to be at home?",
        a: "No. Many customers arrange access in advance and are out while the clean takes place.",
      },
    ],
    serviceSlug: "deep-cleaning",
    serviceLabel: "Deep Cleaning",
    relatedSlugs: [
      "what-is-regular-cleaning",
      "how-often-to-deep-clean-a-house",
      "what-affects-the-price-of-a-home-clean",
    ],
  },
  {
    slug: "airbnb-turnover-cleaning-checklist",
    title: "Airbnb & Holiday Let Turnover Cleaning Checklist",
    shortTitle: "Airbnb Turnover Cleaning Checklist",
    metaDescription:
      "A turnover checklist for Airbnb and holiday let hosts in Bournemouth, Poole and Christchurch: cleaning, linen, restocking and damage checks.",
    excerpt:
      "What to do between guests: cleaning, linen, restocking and a quick property check, so every arrival is five-star ready.",
    readMinutes: 4,
    updated: "2026-11-28",
    intro:
      "Cleanliness is one of the things guests mention most in reviews. A repeatable turnover routine helps every stay start well, especially when check-out and check-in fall on the same day.",
    sections: [
      {
        heading: "On arrival, before cleaning",
        bullets: [
          "Walk through every room and note any damage, missing items or spillages",
          "Strip beds and collect used towels and linen",
          "Open windows to air the property",
          "Take out all rubbish and check the fridge for left-behind food",
        ],
      },
      {
        heading: "Cleaning",
        bullets: [
          "Kitchen: surfaces, hob, microwave, sink and floors",
          "Bathrooms: toilet, shower, bath, basin, mirrors and floors, with limescale kept under control",
          "Bedrooms and living areas: dust, vacuum and mop",
          "Touchpoints: door handles, switches, remote controls",
          "Entrance, balcony or garden area swept",
        ],
      },
      {
        heading: "Linen and presentation",
        bullets: [
          "Fresh bed linen and towels, made up to the same standard each time",
          "Beds made, cushions arranged, surfaces clear",
          "Spare linen stored so it is easy to find",
        ],
      },
      {
        heading: "Restock essentials",
        bullets: [
          "Toilet roll, hand soap, washing-up liquid and bin bags",
          "Tea, coffee and any welcome items you provide",
          "Replace anything broken or missing, and note it for the host",
        ],
      },
      {
        heading: "Final checks",
        bullets: [
          "Lights, heating and appliances set as you want them for the next guest",
          "Keys or key safe ready for the next arrival",
          "Photos of any damage or issues, shared with the host promptly",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the same team do same-day turnovers?",
        a: "It depends on the size of the property and the gap between guests. Tell us your check-out and check-in times when you request a quote.",
      },
      {
        q: "Can you handle linen and restocking?",
        a: "Yes. Linen laundering, restocking guest essentials and key coordination can be included. Tell us what you need when you request a quote.",
      },
      {
        q: "What if something is damaged?",
        a: "We note it during the visit and let the host know, so they can deal with it before the next guest arrives.",
      },
    ],
    serviceSlug: "airbnb-cleaning",
    serviceLabel: "Airbnb & Holiday Let Cleaning",
  },
  {
    slug: "end-of-tenancy-carpet-cleaning",
    title: "Do You Have to Clean the Carpets at the End of a Tenancy?",
    shortTitle: "Carpet Cleaning at the End of a Tenancy",
    metaDescription:
      "Do you have to clean the carpets when you move out? What landlords can and cannot ask for, wear and tear versus damage, and how to protect your deposit.",
    excerpt:
      "What you are expected to do with the carpets, what counts as wear and tear, and how to avoid a deposit dispute.",
    readMinutes: 4,
    updated: "2026-11-28",
    intro:
      "Carpets are one of the most common areas of argument at the end of a tenancy. This guide explains in plain terms what you are normally expected to do, what a landlord can and cannot ask for, and how to protect your deposit. It covers assured shorthold tenancies in England and is general information, not legal advice. Rules differ in Scotland, Wales and Northern Ireland.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "In most cases you are expected to hand the carpets back in the same state of cleanliness as when you moved in, allowing for fair wear and tear. In England, a landlord or agent generally cannot require you to pay for a professional carpet clean as a condition of the tenancy, because the Tenant Fees Act 2019 limits what can be charged. If you are unsure, check the government’s current guidance on the Act.",
          "That does not mean carpets can be left dirty. A landlord can still make a reasonable deduction from the deposit if you leave them in a worse state than the check-in inventory shows, and they should be able to evidence it.",
        ],
      },
      {
        heading: "Wear and tear, or damage?",
        paragraphs: [
          "Fair wear and tear is the ordinary ageing that comes from living in a home. Damage is something beyond that. Only damage, or a clear drop in cleanliness since the start of the tenancy, is normally chargeable.",
        ],
        bullets: [
          "Usually wear and tear: flattened or worn pile in busy areas such as hallways and stairs, and light fading from sunlight",
          "Usually treated as damage: stains, burns, pet accidents, rips, snags and marks from paint or glue",
          "A carpet that was professionally cleaned at the start and is visibly dirty at the end may justify a fair cleaning charge",
        ],
      },
      {
        heading: "When a professional clean is worth it",
        paragraphs: [
          "You are not always required to hire one, but it can be a sensible way to avoid an argument.",
        ],
        bullets: [
          "The inventory says the carpets were professionally cleaned when you moved in",
          "There are stains you cannot remove yourself",
          "You have had pets, or smokers in the home",
          "Your agent is pressing for it, and you would rather settle it than risk a dispute. Ask them to point to the clause in your agreement",
        ],
      },
      {
        heading: "What to do before you move out",
        bullets: [
          "Read your tenancy agreement and the check-in inventory, and note what it says about the carpets",
          "Vacuum thoroughly once the rooms are empty, including edges and under where furniture stood",
          "Deal with stains early, and blot spills instead of scrubbing, which can spread the mark and damage the pile",
          "If you book a professional clean, leave time for the carpets to dry before the inspection and keep windows open. Hot water extraction leaves carpets damp for a few hours",
          "Photograph every room after cleaning, with dates, and keep the receipt for any professional clean",
        ],
      },
      {
        heading: "If your landlord proposes a deduction",
        paragraphs: [
          "Ask for the reasons and the evidence in writing, such as a comparison with the check-in inventory, photos and an invoice for any cleaning. If you disagree, use the free dispute service of the deposit scheme that holds your money. Our guide to getting your deposit back explains the basics.",
        ],
      },
      {
        heading: "Carpet cleaning with Sparkly Space",
        paragraphs: [
          "We can add a carpet deep clean, using hot water extraction, to an end of tenancy clean in Bournemouth, Poole and Christchurch. Tell us which rooms when you request a quote.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to pay for professional carpet cleaning when I move out?",
        a: "Generally, in England, a landlord or agent cannot require you to pay for it as a fee. You are still expected to leave the carpets in the same state of cleanliness as at the start, allowing for fair wear and tear. Check your agreement and the government’s guidance on the Tenant Fees Act.",
      },
      {
        q: "Can a landlord deduct from my deposit for dirty carpets?",
        a: "They can make a fair deduction if the carpets are left less clean than at the start and they can evidence it, for example with the check-in inventory and photos. They cannot deduct for fair wear and tear.",
      },
      {
        q: "What if the carpets were already stained or worn when I moved in?",
        a: "The check-in inventory is the baseline. Marks and wear recorded at the start should not be charged to you at the end.",
      },
      {
        q: "Should I keep the receipt for a professional clean?",
        a: "Yes. A receipt shows what was done and when, and it helps if there is a dispute about the deposit.",
      },
    ],
    serviceSlug: "end-of-tenancy-cleaning",
    serviceLabel: "End of Tenancy Cleaning",
    alsoServiceSlugs: ["custom-cleaning"],
    relatedSlugs: [
      "get-your-tenancy-deposit-back",
      "what-letting-agents-check-at-checkout",
      "end-of-tenancy-cleaning-checklist",
    ],
  },
  {
    slug: "what-letting-agents-check-at-checkout",
    title: "What Do Letting Agents Check at a Checkout Inspection?",
    shortTitle: "What Agents Check at a Checkout Inspection",
    metaDescription:
      "What do letting agents check at a checkout inspection? Cleanliness, damage, keys and meter readings, and how to prepare so you protect your deposit.",
    excerpt:
      "What agents compare against the check-in inventory, the areas that often cost deposits, and a checklist to prepare.",
    readMinutes: 4,
    updated: "2026-11-28",
    intro:
      "At the end of a tenancy, an agent, landlord or independent inventory clerk usually walks through the property and compares it with the check-in inventory. Knowing what they look for makes it much easier to prepare. This guide is general information for tenancies in England, not legal advice.",
    sections: [
      {
        heading: "How the inspection works",
        paragraphs: [
          "The check-out is measured against the check-in report, to spot anything that has changed, been damaged or gone missing. A written check-out report, often with photos, records what they found. A formal inventory check is not a legal requirement, but it is common, and it is the evidence a landlord normally relies on if they want to make a deduction from the deposit.",
          "Many check-outs happen on the last day of the tenancy, and some are carried out after you have left. If you are not there, you will not be able to raise anything until you receive the report. Some agents also offer a visit a few weeks before the end, which gives you time to fix problems. Ask whether yours does.",
        ],
      },
      {
        heading: "What they usually check",
        bullets: [
          "Cleanliness, room by room: kitchen, bathrooms, floors, windows and surfaces",
          "The oven, hob and extractor, where baked-on grease is a frequent cause of cleaning charges",
          "Damage beyond ordinary wear, such as marks, holes, stains and broken fittings",
          "Carpets and flooring, compared with how they were at the start. Our guide to carpets at the end of a tenancy explains wear and tear",
          "Anything missing or moved, checked against the inventory",
          "Gardens, patios and other outside areas, if they came with the property",
          "Items left behind, including rubbish and bins",
          "Keys, counted against the number you were given",
          "Gas, electricity and water meter readings, usually with photos",
        ],
      },
      {
        heading: "Before the inspection: your checklist",
        bullets: [
          "Read the tenancy agreement and the check-in inventory, and note anything that was already marked at the start",
          "Clean to the standard the inventory describes. Our end of tenancy checklist covers every room",
          "Photograph or film every room once cleaning is done, with dates, including inside the oven and cupboards",
          "Take meter readings on the day you leave, with photos, and keep a copy",
          "Count your keys and arrange to hand them back as the agent asks",
          "Ask whether there is a pre-check-out visit, and attend the inspection if you can",
        ],
      },
      {
        heading: "At the inspection",
        paragraphs: [
          "Walk around with them and ask what they are noting. If you disagree with something, say so on the day and follow up in writing, with your photos. Anything recorded in the check-in inventory is the baseline and should not be charged to you at the end.",
        ],
      },
      {
        heading: "After the inspection",
        paragraphs: [
          "You should receive a copy of the check-out report. If the landlord proposes a deduction, ask for the reasons and the evidence in writing. If you disagree, use the free dispute service of the deposit scheme that holds your money. Our guide to getting your tenancy deposit back explains the basics.",
        ],
      },
      {
        heading: "Getting the property ready with Sparkly Space",
        paragraphs: [
          "We can clean to your agent’s checklist or check-out report across Bournemouth, Poole and Christchurch. Send it with your quote request and we will quote to it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to be there for the checkout inspection?",
        a: "Not always, but it is worth attending if you can. If you are not there, you cannot raise anything until you receive the report.",
      },
      {
        q: "What is a check-out report?",
        a: "A written record, usually with photos, of the property’s condition on the day you leave, compared with the check-in inventory.",
      },
      {
        q: "Can I be charged for things that were already there when I moved in?",
        a: "Anything recorded in the check-in inventory is the baseline and should not be charged to you at the end.",
      },
      {
        q: "Should I take meter readings?",
        a: "Yes. Take gas, electricity and water readings on the day you leave, with photos, and give them to your suppliers.",
      },
      {
        q: "Should I clean before or after the inspection?",
        a: "Before. The property should be clean on the day it is checked.",
      },
    ],
    serviceSlug: "end-of-tenancy-cleaning",
    serviceLabel: "End of Tenancy Cleaning",
    relatedSlugs: [
      "what-is-a-pre-checkout-inspection",
      "end-of-tenancy-cleaning-checklist",
      "end-of-tenancy-carpet-cleaning",
      "get-your-tenancy-deposit-back",
    ],
  },
  {
    slug: "what-affects-the-price-of-a-home-clean",
    title: "What Affects the Price of a Home Clean?",
    shortTitle: "What Affects the Price of a Home Clean",
    metaDescription:
      "What affects the price of a home clean? Size, condition, type of clean, extras and access, plus how to compare cleaning quotes fairly.",
    excerpt:
      "What changes the price of a clean, why a quote beats a fixed price, and how to compare quotes fairly.",
    readMinutes: 4,
    updated: "2026-12-09",
    intro:
      "Cleaning prices vary because no two homes are the same. This guide explains what changes the price and how to compare quotes fairly. It also gives our guide prices. At Sparkly Space the final price for every job is confirmed in a quote, so the figure fits your home.",
    sections: [
      {
        heading: "What changes the price",
        bullets: [
          "The type of clean: a regular clean, a deep clean, an end of tenancy clean and a holiday let turnover each involve a different amount of work",
          "The size of the property: the number of bedrooms and bathrooms, and the overall floor area",
          "The condition: more limescale, grease and built-up dust means more time. A first clean, or one that is long overdue, usually takes longer than a clean that follows a regular routine",
          "Extras: inside the oven, inside the fridge, interior windows, a carpet deep clean and a balcony or patio sweep are added to the visit",
          "Access: how the team gets in, and whether there is parking nearby",
          "Your priorities: specific tasks you want done, and pets in the home, so the team can plan for them",
        ],
      },
      {
        heading: "Our guide prices",
        bullets: [
          "Standard clean (weekly, fortnightly or monthly): from £60 for a 1-bedroom flat to from £120 for a 4-bedroom house",
          "Deep clean or one-off clean: from £90 for a 1-bedroom flat to from £190 for a 4-bedroom house",
          "End of tenancy clean: from £100 for a studio to from £230 for a 4-bedroom house",
          "After builders clean: from £140 for a 1-bedroom flat to from £220 for a 3-bedroom house",
          "Extras: inside oven £30, fridge or freezer £15, carpet or upholstery from £25, interior windows from £25",
        ],
        paragraphs: [
          "Prices include labour and basic cleaning products. Parking charges may apply if there is no free parking nearby. Each service page shows the full table.",
        ],
      },
      {
        heading: "Why a quote beats a fixed price",
        paragraphs: [
          "Two homes with the same number of bedrooms can need very different amounts of work. A fixed online price either overcharges the home that is already in good order or leaves the one that needs more with a surprise later. Quoting each job avoids both. Photos, a short video or a quick walkthrough help the cleaner see the size and condition before agreeing the price.",
        ],
      },
      {
        heading: "How to compare quotes fairly",
        paragraphs: [
          "A lower number is not always a better deal. Make sure you are comparing like with like.",
        ],
        bullets: [
          "Ask exactly what is included, ideally as a written checklist",
          "Check whether the price is per hour or fixed for the visit, and whether there is a minimum visit length",
          "Ask whether products and equipment are included, and whether eco-friendly options are available",
          "Find out whether extras such as the oven are included or charged separately",
          "Ask whether the cleaners are insured and what happens if something is missed",
          "Get the quote in writing before the clean",
        ],
      },
      {
        heading: "How to get an accurate quote quickly",
        bullets: [
          "The type of property and the number of bedrooms and bathrooms",
          "The type of clean you want, and how often if it is a regular clean",
          "Any extras you would like",
          "Access details, such as key arrangements and parking",
          "A few photos of the kitchen, bathrooms and any problem areas",
          "Your preferred dates, and your agent’s checklist if it is an end of tenancy clean",
        ],
      },
      {
        heading: "Getting a quote from Sparkly Space",
        paragraphs: [
          "Request a quote online and tell us about your home. We may ask for photos, a short video or a walkthrough before confirming the final price. Quotes are free and carry no obligation, and we cover Bournemouth, Poole and Christchurch.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why are your prices \"from\" prices?",
        a: "Every property and cleaning requirement is different. Our guide prices show where pricing starts, and we confirm the final quote based on the type of cleaning, the size and condition of the property, the level of work involved, access arrangements and any extras, so the price is accurate and there are no surprises.",
      },
      {
        q: "Is a deep clean more expensive than a regular clean?",
        a: "A deep clean covers more and takes longer, so it is priced higher than a single regular visit. For example, our guide price for a 3-bedroom house is from £105 for a standard clean and from £160 for a deep clean. We confirm the final quote for each home.",
      },
      {
        q: "Are extras like the oven charged separately?",
        a: "Extras such as inside the oven, inside the fridge, interior windows and a carpet deep clean are added to the visit. Tell us which you want when you request a quote.",
      },
      {
        q: "Does sending photos help?",
        a: "Yes. Photos or a short video let us see the size and condition of the job, so the quote is accurate.",
      },
      {
        q: "Are quotes free?",
        a: "Yes. Quotes are free and there is no obligation.",
      },
    ],
    serviceSlug: "residential-cleaning",
    serviceLabel: "Residential Cleaning",
    alsoServiceSlugs: ["deep-cleaning"],
    relatedSlugs: [
      "deep-cleaning-vs-regular-cleaning",
      "end-of-tenancy-cleaning-checklist",
      "airbnb-turnover-cleaning-checklist",
    ],
  },
  {
    slug: "how-often-to-deep-clean-a-house",
    title: "How Often Should You Deep Clean a House?",
    shortTitle: "How Often to Deep Clean a House",
    metaDescription:
      "How often should you deep clean a house? Typical timings for the whole home, oven, fridge, mattress and carpets, and the signs it is time to book one.",
    excerpt:
      "How often a whole-home deep clean is worth it, typical timings for the oven, fridge, mattress and carpets, and the signs it is time.",
    readMinutes: 4,
    updated: "2026-11-28",
    intro:
      "There is no single rule for how often a home needs a deep clean. It depends on who lives there, how the home is used and how well it is kept between cleans. This guide gives typical timings and the signs to look for. Sources differ on exact intervals, so treat the figures as a guide and follow manufacturer instructions for appliances, mattresses and carpets.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "For most homes, a full deep clean once or twice a year is enough, with regular cleaning in between. Households with pets, young children, allergies or heavy daily use may want one more often, and it is also worth doing after building work, illness, a long busy spell, or when you move in or out.",
        ],
      },
      {
        heading: "Typical timings for the harder jobs",
        bullets: [
          "Oven: wipe the door and spills often, and deep clean every three to six months, or sooner if grease builds up",
          "Fridge and freezer: deep clean every three to six months, and wipe spills as they happen",
          "Mattress: vacuum every few weeks, and rotate and deep clean every three to six months, following the manufacturer’s care advice",
          "Carpets: vacuum weekly, and more often in busy areas. A deep clean such as hot water extraction is typically every six to eighteen months, depending on traffic and pets",
          "Bathrooms: limescale and grout need a proper deep clean when they build up, which happens faster in hard water areas",
          "Skirting boards, door frames, switches, blinds and vents: a few times a year",
        ],
      },
      {
        heading: "Signs it is time for a deep clean",
        bullets: [
          "Limescale or grease that normal cleaning no longer shifts",
          "Dust building up on blinds, vents, skirting boards and door frames",
          "A stale or musty smell that returns after you clean",
          "Marks and build-up around taps, switches and door handles",
          "You have just moved in, or you are about to move out",
          "You are starting with a new cleaner or cleaning service",
        ],
      },
      {
        heading: "Spreading the work through the year",
        paragraphs: [
          "If a full deep clean feels like too much at once, work through the home by season. Do the kitchen appliances and bathrooms in one season, bedrooms and mattresses in the next, then windows, blinds and carpets. A professional deep clean once or twice a year can then handle the heavy jobs while you keep up the rest.",
        ],
      },
      {
        heading: "Deep clean once, then keep it up",
        paragraphs: [
          "A deep clean resets the home. Regular weekly or fortnightly cleaning then keeps it that way, so the next deep clean is lighter work. Our guide to deep cleaning versus regular cleaning explains how the two fit together.",
        ],
      },
      {
        heading: "Deep cleaning with Sparkly Space",
        paragraphs: [
          "Our deep clean is a thorough top-to-bottom clean covering limescale, skirting boards, door frames, switches, blinds, vents and the edges of every room. Inside the oven, inside the fridge, interior windows and a carpet deep clean can be added. We cover Bournemouth, Poole and Christchurch, and quotes are free.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I deep clean my house?",
        a: "Once or twice a year suits most homes, with regular cleaning in between. Homes with pets, young children or allergies may want one more often.",
      },
      {
        q: "How often should I deep clean the oven?",
        a: "Wipe the door and spills regularly, and deep clean every three to six months, or sooner if grease builds up. Check your oven’s instructions.",
      },
      {
        q: "How often should carpets be deep cleaned?",
        a: "Typically every six to eighteen months, depending on how busy the area is and whether you have pets. Follow the carpet manufacturer’s advice.",
      },
      {
        q: "Is a deep clean worth it if I already clean regularly?",
        a: "Regular cleaning keeps surfaces tidy but often misses limescale, built-up grease and the edges of rooms. An occasional deep clean resets those.",
      },
      {
        q: "How long does a deep clean take?",
        a: "It depends on the size and condition of the home. We estimate the work when we prepare your quote.",
      },
    ],
    serviceSlug: "deep-cleaning",
    serviceLabel: "Deep Cleaning",
    alsoServiceSlugs: ["residential-cleaning"],
    relatedSlugs: [
      "deep-cleaning-vs-regular-cleaning",
      "what-affects-the-price-of-a-home-clean",
      "end-of-tenancy-carpet-cleaning",
    ],
  },
  {
    slug: "holiday-let-cleaning-diy-or-hire",
    title: "Holiday Let Cleaning: Should You Do It Yourself or Hire a Cleaner?",
    shortTitle: "Holiday Let Cleaning: DIY or Hire",
    metaDescription:
      "Should you clean your holiday let yourself or hire a cleaner? The factors that matter, a simple way to decide, and what to ask before you hire.",
    excerpt:
      "When doing turnovers yourself works, when hiring makes sense, and what to ask before you hire a cleaner.",
    readMinutes: 4,
    updated: "2026-11-28",
    intro:
      "Every holiday let host faces the same question: clean between guests yourself, or hire someone? There is no single right answer. It depends on where you live, how many properties you have and how tight your changeovers are. This guide sets out the factors so you can decide.",
    sections: [
      {
        heading: "What a turnover involves",
        paragraphs: [
          "A good turnover is more than a quick tidy. Our Airbnb turnover checklist covers it in detail, and the main parts are:",
        ],
        bullets: [
          "Cleaning the kitchen, bathrooms, bedrooms, living areas and floors",
          "Stripping and remaking beds, and replacing towels",
          "Restocking essentials such as tea, coffee, handwash and toilet rolls",
          "Checking for damage and left-behind items",
          "Handing over keys or resetting the key safe",
          "The time around the clean itself: laundry, buying supplies and travelling to the property",
        ],
      },
      {
        heading: "When doing it yourself works",
        bullets: [
          "You live close to the property, so the travel time is small",
          "You have one property, or a few, and changeovers are not squeezed",
          "Your guests often stay for several nights, so there is a gap between bookings",
          "You want full control over the standard and enjoy doing it",
        ],
      },
      {
        heading: "When hiring makes sense",
        bullets: [
          "You live far from the property, or are away often",
          "Check-out and check-in fall on the same day, so the clean has to be quick and reliable",
          "You have several properties, or a busy summer season",
          "You want a consistent standard every time, and cover if you are unwell or on holiday",
          "You want damage and left-behind items reported with photos",
        ],
      },
      {
        heading: "The hidden costs of doing it yourself",
        paragraphs: [
          "Doing it yourself saves the cleaner’s fee, but it is not free. Count the travel time, the laundry, the supplies and being on call at every changeover. A rushed turnover can also cost you in guest reviews, which often mention cleanliness.",
        ],
      },
      {
        heading: "What to ask before you hire",
        bullets: [
          "What is included, ideally as a written checklist",
          "Whether linen and towels are handled, and whether laundry is included or extra",
          "How keys and key safes are handled",
          "Whether damage and left-behind items are reported, and how",
          "Whether they can cover same-day changeovers and peak weekends",
          "What happens if the cleaner cannot make it",
          "Whether they are insured, and how pricing works, whether per visit or by the hour",
        ],
      },
      {
        heading: "A middle option",
        paragraphs: [
          "Many hosts split the work. They do routine turnovers themselves in quiet periods and hire a cleaner for busy weeks, or for a deep clean once or twice a year, such as before the season starts. Our guide to how often to deep clean a house gives typical timings.",
        ],
      },
      {
        heading: "Holiday let cleaning with Sparkly Space",
        paragraphs: [
          "Our turnover clean covers surfaces and touchpoints, fresh linen and towels, the kitchen and bathrooms, restocking essentials, bins, floors, and a damage check with photos of anything left behind. Key exchange coordination and offsite linen laundry can be added. We cover Bournemouth, Poole and Christchurch. Tell us your check-out and check-in times when you request a quote, which is free.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I clean my holiday let myself?",
        a: "Yes, and many hosts do, especially when they live nearby and changeovers are not tight. It gets harder with same-day changeovers, long distances or several properties.",
      },
      {
        q: "Do cleaners handle the linen and towels?",
        a: "With our turnover clean, fresh linen and towels and dressing the beds are part of the visit. Offsite laundry of sheets and towels can be added.",
      },
      {
        q: "What happens if there is damage?",
        a: "We check the property during each turnover and report damage and left-behind items with photos, so you can deal with it before the next guest arrives.",
      },
      {
        q: "How do I get a quote for a holiday let?",
        a: "Request a quote online and tell us the size of the property, your check-out and check-in times, and your linen and key arrangements. Quotes are free.",
      },
      {
        q: "How often should a holiday let get a deep clean?",
        a: "A turnover covers the guest-facing basics. A deep clean once or twice a year, such as before the season starts, keeps limescale and grease under control.",
      },
    ],
    serviceSlug: "airbnb-cleaning",
    serviceLabel: "Airbnb & Holiday Let Cleaning",
    relatedSlugs: [
      "airbnb-turnover-cleaning-checklist",
      "how-often-to-deep-clean-a-house",
      "what-affects-the-price-of-a-home-clean",
    ],
  },
  {
    slug: "what-affects-the-price-of-office-cleaning",
    title: "What Affects the Price of Office Cleaning in Bournemouth, Poole & Christchurch?",
    shortTitle: "What Affects the Price of Office Cleaning",
    metaDescription:
      "The factors that decide what office and commercial cleaning costs in Bournemouth, Poole and Christchurch: size, frequency, washrooms, hours and more.",
    excerpt:
      "Size, frequency, washrooms, flooring and timing: the factors behind an office cleaning quote, and how to get an accurate one.",
    readMinutes: 4,
    updated: "2026-12-09",
    intro:
      "There is no single price for office cleaning, because no two workplaces are the same. A small studio visited weekly and a busy open-plan office cleaned every evening need very different amounts of time. Our guide rates are from £17 an hour for a daily clean, from £20 an hour for weekly visits and from £100 for a one-off deep clean. These are the factors that move the final price, so you know what to tell a cleaning company to get an accurate quote.",
    sections: [
      {
        heading: "Size and layout of the premises",
        paragraphs: [
          "Floor area is the starting point, but layout matters as much. Many small rooms take longer than one large open space, and multiple floors add time moving equipment between them.",
        ],
      },
      {
        heading: "How often the cleaner visits",
        paragraphs: [
          "Visit frequency changes the work done on each visit. A daily clean can concentrate on touchpoints, bins, kitchens and washrooms, while a weekly clean has more to catch up on each time.",
        ],
      },
      {
        heading: "Washrooms, kitchens and shared areas",
        bullets: [
          "The number of toilets, basins and showers",
          "Staff kitchens, breakrooms and dishwashers",
          "Reception, meeting rooms and communal areas",
        ],
      },
      {
        heading: "Floors and surfaces",
        paragraphs: [
          "Carpet, hard flooring and glass each need different equipment and time. Large amounts of glass, such as partitions and entrance doors, add polishing time.",
        ],
      },
      {
        heading: "Timing and access",
        paragraphs: [
          "Early morning, evening and weekend visits are common because they avoid disrupting your team. Access arrangements such as keys, fobs and alarm codes are agreed in advance.",
        ],
      },
      {
        heading: "What to tell a cleaning company",
        bullets: [
          "Address and approximate size of the premises",
          "Number of floors, washrooms and kitchens",
          "How many staff are on site and how busy it is",
          "How often you want visits and at what times",
          "Anything specific, such as carpets, windows or a one-off deep clean",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does office cleaning cost?",
        a: "Our guide rates are from £17 an hour for a daily clean, from £20 an hour for weekly visits and from £100 for a one-off deep clean. The final price depends on the size of the premises, how often you need visits, the number of washrooms and kitchens and the hours. Quotes are free.",
      },
      {
        q: "Can you give a quote without visiting?",
        a: "Often yes. Photos, a short video or a quick call can be enough for a small office. For larger sites we may suggest a short walkthrough so the quote is accurate.",
      },
    ],
    serviceSlug: "commercial-cleaning",
    serviceLabel: "Commercial & Office Cleaning",
    relatedSlugs: [
      "how-often-should-an-office-be-cleaned",
      "office-cleaning-checklist",
      "what-affects-the-price-of-a-home-clean",
    ],
  },
  {
    slug: "how-often-should-an-office-be-cleaned",
    title: "How Often Should an Office Be Cleaned?",
    shortTitle: "How Often Should an Office Be Cleaned?",
    metaDescription:
      "How often should an office be cleaned? A practical guide to daily, weekly and deeper cleaning schedules for offices in Bournemouth, Poole and Christchurch.",
    excerpt:
      "Daily, several times a week or weekly: how to choose a cleaning schedule that fits your team size and footfall.",
    readMinutes: 4,
    updated: "2026-12-09",
    intro:
      "The right cleaning frequency for an office depends on how many people use it, how much visitors come through and what the space is used for. There is no legal formula for most offices, but there are sensible rules of thumb that keep a workplace clean without overspending.",
    sections: [
      {
        heading: "Daily cleaning",
        paragraphs: [
          "Best for busy offices, shared workspaces and anywhere with regular visitors. A daily visit keeps washrooms, kitchens and bins fresh and tackles high-contact surfaces like door handles, light switches and shared equipment.",
        ],
      },
      {
        heading: "Two to three times a week",
        paragraphs: [
          "A good balance for small and medium offices. Washrooms, kitchens and floors are cleaned on each visit, with desks and touchpoints wiped over.",
        ],
      },
      {
        heading: "Weekly cleaning",
        paragraphs: [
          "Suitable for small offices with few staff, such as a studio or professional practice. Expect a thorough clean of floors, washrooms and kitchen once a week.",
        ],
      },
      {
        heading: "Deeper cleans",
        bullets: [
          "Carpets and hard floors: every few months, or sooner in high-traffic areas",
          "Interior windows and glass partitions: monthly or quarterly",
          "Kitchen appliances such as microwaves and fridges: regularly, depending on use",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "Start with the busiest areas: washrooms, kitchens and reception. If these look tired by the end of the week, increase the frequency or add a mid-week visit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the cleaning be done outside working hours?",
        a: "Yes. Early morning, evening and weekend visits are available so your team and visitors are not disturbed.",
      },
      {
        q: "Can I change the schedule later?",
        a: "Yes. Tell us if your needs change, for example a busier season or a new team, and we will agree an updated schedule.",
      },
    ],
    serviceSlug: "commercial-cleaning",
    serviceLabel: "Commercial & Office Cleaning",
    relatedSlugs: [
      "what-affects-the-price-of-office-cleaning",
      "office-cleaning-checklist",
      "how-often-to-deep-clean-a-house",
    ],
  },
  {
    slug: "office-cleaning-checklist",
    title: "Office Cleaning Checklist: What a Commercial Clean Should Cover",
    shortTitle: "Office Cleaning Checklist",
    metaDescription:
      "A practical office cleaning checklist for businesses in Bournemouth, Poole and Christchurch: desks, kitchens, washrooms, floors and reception.",
    excerpt:
      "What a proper commercial office clean should cover, area by area, so you know what to expect from your cleaner.",
    readMinutes: 4,
    updated: "2026-12-09",
    intro:
      "A written checklist keeps an office clean consistent from one visit to the next and makes it easy to check the work. Use this as a starting point and add anything specific to your premises.",
    sections: [
      {
        heading: "Work areas",
        bullets: [
          "Desks wiped, including keyboards, phones and other high-contact items where staff allow",
          "Bins emptied and recycling sorted",
          "Floors vacuumed or mopped",
          "Skirting boards, window sills and shelves dusted",
        ],
      },
      {
        heading: "Kitchens and breakrooms",
        bullets: [
          "Worktops, sinks and taps cleaned and disinfected",
          "Tables, chairs and microwave exteriors wiped",
          "Fridge exteriors and handles cleaned",
          "Bins emptied and floor mopped",
        ],
      },
      {
        heading: "Washrooms",
        bullets: [
          "Toilets, urinals and basins cleaned and disinfected",
          "Mirrors, taps and dispensers wiped",
          "Consumables restocked where provided",
          "Floors mopped and bins emptied",
        ],
      },
      {
        heading: "Reception and shared areas",
        bullets: [
          "Entrance doors and glass partitions polished",
          "Reception desk and waiting area wiped and tidied",
          "Door handles, light switches and handrails disinfected",
          "Entrance mats and floors cleaned",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the checklist be tailored to my premises?",
        a: "Yes. Tell us what matters most, such as a gym, a retail unit or a clinic, and we will build a checklist around it when we quote.",
      },
      {
        q: "Do you supply cleaning products?",
        a: "Tell us your preferences when you request a quote, including any eco-friendly or product requirements, and we will confirm what is included.",
      },
    ],
    serviceSlug: "commercial-cleaning",
    serviceLabel: "Commercial & Office Cleaning",
    relatedSlugs: [
      "what-affects-the-price-of-office-cleaning",
      "how-often-should-an-office-be-cleaned",
      "deep-cleaning-vs-regular-cleaning",
    ],
  },
  {
    slug: "what-is-regular-cleaning",
    title: "What Is Regular Cleaning? What a Regular Home Clean Includes",
    shortTitle: "What Is Regular Cleaning?",
    metaDescription:
      "What is regular cleaning? See what a regular home clean includes, what is extra, how often to book it, and how to get ready for the first visit.",
    excerpt:
      "What a regular home clean is, what it includes room by room, what counts as an extra, and how often to book it.",
    readMinutes: 4,
    updated: "2026-12-11",
    intro:
      "Regular cleaning is the routine clean that keeps a home tidy and hygienic between bigger jobs, usually booked weekly, fortnightly or monthly. This guide explains what it covers, what it does not, and how to get the most from it.",
    sections: [
      {
        heading: "What regular cleaning means",
        paragraphs: [
          "A regular clean, also called a standard or domestic clean, is a repeat visit that works through the same checklist each time. It is different from a deep clean, which is a one-off, top-to-bottom reset. Our guide to deep cleaning versus regular cleaning compares the two.",
        ],
      },
      {
        heading: "What a regular clean includes, room by room",
        bullets: [
          "Kitchen: worktops, sinks and kitchen surfaces cleaned and polished",
          "Bathrooms: toilets, basins, showers and baths cleaned and disinfected",
          "Floors: carpets vacuumed and hard floors cleaned throughout",
          "Living areas and bedrooms: furniture, fixtures and reachable skirting boards dusted",
          "Tidying: bins emptied with fresh liners, and clutter organised",
          "Beds made with fresh linen, if it is laid out for the team",
        ],
      },
      {
        heading: "What is not included",
        paragraphs: [
          "A regular clean does not usually cover the jobs that need extra time. Heavy limescale, built-up grease and detailed cleaning of skirting boards and door frames belong to a deep clean. These extras can be added to a regular visit:",
        ],
        bullets: [
          "Inside the oven",
          "Inside the fridge",
          "Interior windows",
          "A carpet deep clean for a room",
          "A balcony or patio sweep",
        ],
      },
      {
        heading: "How often to book",
        bullets: [
          "Weekly: busy households, homes with pets or young children, or anyone who wants the home always ready",
          "Fortnightly: a common balance between cost and keeping on top of things",
          "Monthly: lighter use, or to keep a home in order between deeper cleans",
        ],
        paragraphs: [
          "Regular visits tend to be quicker than a first clean, because the home is being kept in order. Many customers book a deep clean first and then move to regular visits to keep it that way.",
        ],
      },
      {
        heading: "How to get ready for a visit",
        bullets: [
          "Tidy surfaces and clear floors where you can, so the time goes on cleaning",
          "Tell us your priorities, such as rooms or tasks you want most attention on",
          "Share access and parking details",
          "Let us know about pets",
          "Lay out fresh linen if you would like the beds made",
        ],
      },
      {
        heading: "What a regular clean costs",
        paragraphs: [
          "The price depends on the size of the home and how often you book. Our guide prices are on the residential cleaning page, and our guide to what affects the price of a home clean explains what moves the final quote.",
        ],
      },
      {
        heading: "Regular cleaning with Sparkly Space",
        paragraphs: [
          "We offer regular weekly, fortnightly and monthly cleaning across Bournemouth, Poole and Christchurch. Tell us your routine and any priorities when you request a quote, which is free.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is regular cleaning?",
        a: "Regular cleaning is a repeat, routine clean, booked weekly, fortnightly or monthly, that works through the same checklist each time to keep a home tidy and hygienic.",
      },
      {
        q: "What is the difference between regular cleaning and deep cleaning?",
        a: "A regular clean keeps a home tidy week to week. A deep clean covers more, including limescale, skirting boards, door frames, switches, blinds, vents and the edges of every room. Our deep cleaning versus regular cleaning guide explains the difference.",
      },
      {
        q: "Does a regular clean include the oven and fridge?",
        a: "Not as standard. Inside the oven, inside the fridge, interior windows and a carpet deep clean for a room can be added to a visit.",
      },
      {
        q: "How often should I book regular cleaning?",
        a: "Most customers choose weekly or fortnightly, and some choose monthly. Tell us your routine when you request a quote and we will agree a schedule that suits you.",
      },
      {
        q: "Do I need to be at home for a regular clean?",
        a: "No. Many customers are out while the clean takes place. Agree access, such as a key safe or key exchange, when you request a quote.",
      },
    ],
    serviceSlug: "residential-cleaning",
    serviceLabel: "Residential Cleaning",
    relatedSlugs: [
      "deep-cleaning-vs-regular-cleaning",
      "how-often-to-deep-clean-a-house",
      "what-affects-the-price-of-a-home-clean",
    ],
  },
  {
    slug: "what-is-a-pre-checkout-inspection",
    title: "What Is a Pre-Checkout Inspection? A Guide for Tenants",
    shortTitle: "What Is a Pre-Checkout Inspection?",
    metaDescription:
      "What is a pre-checkout inspection? What it is, whether you have to allow one, what agents look at, and how to use it to protect your deposit.",
    excerpt:
      "What a pre-checkout inspection is, whether you have to allow one, and how to use it to fix problems before the final check-out.",
    readMinutes: 4,
    updated: "2026-12-11",
    intro:
      "A pre-checkout inspection is an early look at the property before your tenancy ends, so problems can be fixed before the final check-out. This guide explains what it is, whether you have to agree to one, and how to make the most of it. It is general information for tenancies in England, not legal advice.",
    sections: [
      {
        heading: "What a pre-checkout inspection is",
        paragraphs: [
          "It is a visit, usually a few weeks before the tenancy ends and often in the last month, where an agent, landlord or inventory clerk looks at the condition of the property. It is separate from the final check-out. Its purpose is to flag problems early, such as cleaning, marks or damage, so you have time to put them right before the inspection that decides any deposit deductions.",
          "It is not a legal requirement. Many agents do not offer one, and where they do it is usually an optional extra step.",
        ],
      },
      {
        heading: "Do you have to allow one?",
        paragraphs: [
          "Usually you are not obliged to attend or to agree to an extra visit unless your tenancy agreement says so. Landlords and agents generally need to give at least 24 hours’ written notice and arrange a reasonable time, and they cannot normally enter without your agreement except in an emergency. Rules for tenancies in England are changing, so check your agreement and the government’s current guidance.",
          "It is often worth agreeing, because it gives you a list of issues while there is still time to deal with them.",
        ],
      },
      {
        heading: "What they usually look at",
        paragraphs: [
          "The visit covers the same ground as the final check-out, compared with your check-in inventory. Our guide to what letting agents check at a checkout inspection goes through it in detail. In short:",
        ],
        bullets: [
          "Cleanliness, room by room, including the oven and bathrooms",
          "Marks, damage and anything beyond ordinary wear",
          "Carpets and flooring",
          "Anything missing or moved since the inventory",
          "Outside areas, if they came with the property",
        ],
      },
      {
        heading: "How to use it",
        bullets: [
          "Attend if you can, so you can see what is noted and ask questions",
          "Ask for the issues in writing, or a copy of the report",
          "Photograph or film the property, with dates",
          "Check any point you disagree with against the check-in inventory, and raise it in writing",
          "Plan the fixes and the clean before the final check-out",
        ],
      },
      {
        heading: "After the visit: booking the clean",
        paragraphs: [
          "If cleaning is on the list, book your end of tenancy clean for after your belongings are out and before the final check-out, so the property is clean on the day it is checked. Our end of tenancy checklist covers every room.",
        ],
      },
      {
        heading: "Getting the property ready with Sparkly Space",
        paragraphs: [
          "We clean to your agent’s checklist or check-out report across Bournemouth, Poole and Christchurch. Send the pre-checkout notes with your quote request and we will quote to them.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a pre-checkout inspection?",
        a: "A visit, usually a few weeks before the tenancy ends, where an agent or landlord looks at the condition of the property and flags problems early, so you can fix them before the final check-out.",
      },
      {
        q: "Is a pre-checkout inspection compulsory?",
        a: "It is not a legal requirement. Some agents offer it as an optional step. Check your tenancy agreement and ask the agent in writing whether you have to attend.",
      },
      {
        q: "How much notice should I get?",
        a: "Landlords and agents generally need to give at least 24 hours’ written notice and arrange a reasonable time. They cannot normally enter without your agreement except in an emergency. Rules in England are changing, so check your agreement and current government guidance.",
      },
      {
        q: "Can I be charged for a pre-checkout inspection?",
        a: "Shelter advises that tenants cannot be charged fees for inspections. If an agent asks for a payment, ask for the reason in writing and check current guidance.",
      },
      {
        q: "When should I book the end of tenancy clean?",
        a: "After your belongings are out and before the final check-out, so the property is clean on the day it is checked.",
      },
    ],
    serviceSlug: "end-of-tenancy-cleaning",
    serviceLabel: "End of Tenancy Cleaning",
    relatedSlugs: [
      "what-letting-agents-check-at-checkout",
      "end-of-tenancy-cleaning-checklist",
      "get-your-tenancy-deposit-back",
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
