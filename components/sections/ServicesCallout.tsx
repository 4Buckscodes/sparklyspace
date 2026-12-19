import React from "react";
import Link from "next/link";
import { Check, Home, Sparkles, KeyRound, BedDouble, Building2, SlidersHorizontal } from "lucide-react";

type ServiceCard = {
  slug: string;
  title: string;
  tag: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  included: string[];
  extras?: string;
};

const services: ServiceCard[] = [
  { slug: "residential", title: "Regular Home Cleaning", tag: "Most popular", description: "A dependable weekly or fortnightly clean, shaped around your home and routine.", icon: Home, included: ["Kitchen surfaces and sinks", "Floors vacuumed and mopped", "Bathrooms cleaned", "Reachable surfaces dusted"], extras: "Optional oven, fridge and interior window cleaning." },
  { slug: "deep-clean", title: "Deep Cleaning", tag: "Best for a first booking", description: "A detailed reset for built-up dust, limescale and areas needing extra attention.", icon: Sparkles, included: ["Regular-clean scope included", "Skirting, frames and switches", "Limescale on accessible fittings", "Blinds and fixtures dusted"], extras: "Oven, fridge and carpet cleaning can be discussed." },
  { slug: "end-of-tenancy", title: "End of Tenancy", tag: "Checkout focused", description: "A detailed move-out clean planned around your landlord or agent’s checklist.", icon: KeyRound, included: ["Rooms, fixtures and appliances", "Internal windows, frames and sills", "Cupboards and drawers inside", "Edges and key checkout areas"], extras: "Share the inventory checklist when enquiring so we can confirm scope." },
  { slug: "airbnb", title: "Airbnb & Holiday Lets", tag: "Guest ready", description: "Turnaround cleaning for holiday homes, hosts and property managers.", icon: BedDouble, included: ["High-touch surfaces cleaned", "Beds made with laid-out linen", "Kitchen and bathroom turnaround", "Restock or damage notes by agreement"], extras: "Linen laundry and key coordination can be discussed." },
  { slug: "commercial", title: "Offices & Commercial", tag: "Workplace ready", description: "Scheduled cleaning for offices, retail spaces and other workplaces.", icon: Building2, included: ["Desks and shared touchpoints", "Kitchens and washrooms", "Floors and entrance areas", "Scheduling around operations"], extras: "Tell us your opening hours and required frequency." },
  { slug: "custom", title: "Custom Cleaning", tag: "Built to your brief", description: "A tailored scope for post-builders, carpets, windows or unusual cleaning jobs.", icon: SlidersHorizontal, included: ["Priorities agreed with you", "One-off or recurring enquiries", "Product preferences noted", "Access and timing considered"], extras: "Describe the job and we’ll confirm what’s possible." },
];

export default function ServicesCallout() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-y border-slate-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 max-w-2xl sm:mb-10">
          <p className="text-sm font-bold uppercase tracking-wider text-sky-800">Cleaning services</p>
          <h2 id="services-heading" className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Pick the clean that fits your property</h2>
          <p className="mt-3 text-slate-700">Every property is different. Choose a starting point and tell us what matters so we can confirm the right scope.</p>
        </header>
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, ...service }) => (
            <article key={service.slug} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#fffdf6] p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800"><Icon className="h-5 w-5" /></span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800">{service.tag}</span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-slate-950">{service.title}</h3>
              <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-slate-700">{service.description}</p>
              <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-700">Typical checklist</p>
              <ul className="mt-2 space-y-2">
                {service.included.map((item) => <li key={item} className="flex gap-2 text-sm text-slate-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />{item}</li>)}
              </ul>
              {service.extras && <p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600"><strong className="text-slate-800">Also available:</strong> {service.extras}</p>}
              <Link href={`/book?service=${service.slug}#quote`} className="mt-auto inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-800 px-4 py-3 mt-5 font-bold text-white hover:bg-sky-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800">Request a Quote</Link>
            </article>
          ))}
        </div>
        <aside className="mt-8 flex flex-col gap-4 rounded-2xl bg-sky-950 p-5 text-white sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div><h3 className="text-xl font-extrabold">Not sure which clean you need?</h3><p className="mt-1 text-sm text-sky-100">Tell us your property size and priorities. We’ll help work out a suitable scope.</p></div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a className="min-h-11 rounded-lg bg-white px-4 py-3 text-center font-bold text-sky-950" href="tel:+447552427880">Call 07552 427880</a>
            <a className="min-h-11 rounded-lg bg-emerald-700 px-4 py-3 text-center font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="https://wa.me/447552427880">WhatsApp</a>
            <Link className="min-h-11 rounded-lg border border-white/60 px-4 py-3 text-center font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="/book#quote">Send the Quote Form</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
