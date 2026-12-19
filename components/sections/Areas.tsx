import React from "react";
import Link from "next/link";

type ServiceArea = { name: string; postcodes: string };
const areas: ServiceArea[] = [
  { name: "Bournemouth", postcodes: "BH1–BH11" },
  { name: "Poole", postcodes: "BH12–BH18" },
  { name: "Christchurch", postcodes: "BH23" },
  { name: "Ferndown & Wimborne", postcodes: "BH21, BH22" },
  { name: "Purbeck & Wareham", postcodes: "BH19, BH20" },
];

export default function Areas() {
  return (
    <section aria-labelledby="areas-heading" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="areas-heading" className="text-3xl font-extrabold tracking-tight text-slate-950">Areas we cover</h2>
        <p className="mt-2 text-slate-700">Cleaning enquiries welcome across Bournemouth, Poole, Christchurch and surrounding Dorset towns. Availability depends on your location and schedule.</p>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {areas.map((area) => (
            <li key={area.name} className="rounded-xl border border-slate-200 bg-[#fffdf6] p-4">
              <h3 className="font-bold text-slate-950">{area.name}</h3>
              <p className="mt-1 text-sm text-slate-700">{area.postcodes}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-700">Outside these postcodes? Send us your location and requirements; we’ll confirm whether we can help.</p>
          <Link href="/book#quote" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-700 px-5 py-3 font-bold text-white hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Ask about your area</Link>
        </div>
      </div>
    </section>
  );
}
