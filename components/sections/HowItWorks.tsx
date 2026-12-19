import React from "react";

const steps = [
  { title: "Tell us what you need", description: "Share your property details, priorities and preferred timing in the enquiry." },
  { title: "We prepare the clean", description: "We review your requirements and agree the scope, access and practical details with you." },
  { title: "Clean to the agreed list", description: "Your cleaner follows the agreed room-by-room priorities for the visit." },
  { title: "Review the result", description: "Let us know how it went and contact us promptly if anything needs attention." },
] as const;

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-heading" className="bg-sky-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="how-it-works-heading" className="text-3xl font-extrabold tracking-tight text-slate-950">How a clean works</h2>
        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-sky-100 bg-white p-5">
              <span aria-hidden="true" className="text-sm font-extrabold text-sky-800">0{index + 1}</span>
              <h3 className="mt-2 font-extrabold text-slate-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
