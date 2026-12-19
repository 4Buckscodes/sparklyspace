import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const services = [
  { tag: "Most Popular", title: "Regular Home Cleaning", slug: "residential", desc: "A consistent, high-standard clean for your weekly or fortnightly routine.", items: ["Kitchen surfaces and sinks sanitised", "Floors vacuumed and sanitised", "Bathrooms disinfected", "Furniture and reachable skirting dusted"] },
  { tag: "Best for First Booking", title: "Deep Cleaning", slug: "deep-clean", desc: "A top-to-bottom reset before regular maintenance or after a busy season.", items: ["Everything in a regular clean", "Skirting, frames and switches wiped", "Limescale removed", "Blinds and fixtures dusted"] },
  { tag: "Inventory Checkout Ready", title: "End of Tenancy", slug: "end-of-tenancy", desc: "A thorough checkout clean aligned to your landlord or agent checklist.", items: ["Appliances and internal windows", "Cupboards and drawers inside and out", "Fixtures and fittings cleaned", "Edges and deposit-critical areas"] },
  { tag: "Guest Ready", title: "Airbnb & Holiday Lets", slug: "airbnb", desc: "Reliable turnarounds between stays for Dorset hosts and property managers.", items: ["High-touch points sanitised", "Fresh linens and beds dressed", "Restocking and damage checks", "Same-day slots where available"] },
  { tag: "Workplace Ready", title: "Offices & Commercial", slug: "commercial", desc: "Flexible cleaning for offices, retail spaces and gyms around your hours.", items: ["Desks and shared touchpoints", "Kitchens and washrooms disinfected", "Floors and entrances finished", "Early or evening schedules"] },
  { tag: "Built to Your Brief", title: "Custom Cleaning", slug: "custom", desc: "Post-builders, carpets, interior windows or a scope shaped around your list.", items: ["Checklist tailored to your brief", "One-off or short-notice options", "Eco or standard products", "Priority rooms and access discussed"] },
];

export default function ServicesCallout() {
  return <section id="services" className="bg-white border-y border-slate-100 py-12 sm:py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <header className="max-w-2xl mb-8 sm:mb-10"><p className="text-sm font-bold uppercase tracking-wider text-sky-700">Services</p><h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 mt-2">Pick the clean that fits your property</h2><p className="text-slate-600 mt-3">Every property is different, so every clean gets a personal quote. Tell us what matters and we’ll put it on your checklist.</p></header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s) => <article key={s.slug} className="rounded-2xl border border-slate-200 bg-[#fffdf6] p-5 sm:p-6 flex flex-col shadow-sm">
          <span className="self-start rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">{s.tag}</span><h3 className="text-xl font-extrabold text-slate-950 mt-4">{s.title}</h3><p className="text-sm leading-relaxed text-slate-700 mt-2">{s.desc}</p>
          <ul className="space-y-2 mt-4">{s.items.map(item => <li key={item} className="flex gap-2 text-sm text-slate-700"><Check className="w-4 h-4 mt-0.5 text-emerald-700 shrink-0" aria-hidden="true"/>{item}</li>)}</ul>
          <Link href={`/book?service=${s.slug}#quote`} className="mt-5 inline-flex justify-center items-center min-h-11 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Request a Quote</Link>
        </article>)}
      </div>
      <aside className="mt-8 rounded-2xl bg-sky-950 text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div><h3 className="text-xl font-extrabold">Not sure which clean you need?</h3><p className="text-sky-100 text-sm mt-1">Tell us your property size and what matters most. We’ll recommend a scope, with no obligation.</p></div>
        <div className="flex flex-col sm:flex-row gap-2"><a className="rounded-lg bg-white text-sky-950 px-4 py-3 text-center font-bold" href="tel:+447552427880">Call 07552 427880</a><a className="rounded-lg bg-emerald-600 px-4 py-3 text-center font-bold" href="https://wa.me/447552427880">WhatsApp</a><Link className="rounded-lg border border-white/50 px-4 py-3 text-center font-bold" href="/book#quote">Send the Quote Form</Link></div>
      </aside>
    </div>
  </section>;
}
