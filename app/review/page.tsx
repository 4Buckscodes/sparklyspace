"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Heart, Loader2, Star } from "lucide-react";

const serviceOptions = [
  "Regular domestic cleaning",
  "Deep cleaning",
  "End of tenancy cleaning",
  "Office / commercial cleaning",
  "Airbnb / holiday let cleaning",
  "Other",
];

type FormState = {
  customer_name: string;
  customer_email: string;
  service_type: string;
  service_date: string;
  overall_rating: number;
  cleaning_quality_rating: number;
  punctuality_rating: number;
  professionalism_rating: number;
  would_recommend: boolean;
  review_text: string;
  permission_to_publish: boolean;
  website: string;
};

const initialForm: FormState = {
  customer_name: "",
  customer_email: "",
  service_type: "",
  service_date: "",
  overall_rating: 0,
  cleaning_quality_rating: 0,
  punctuality_rating: 0,
  professionalism_rating: 0,
  would_recommend: true,
  review_text: "",
  permission_to_publish: false,
  website: "",
};

function RatingPicker({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-slate-700">{label}</legend>
      <div className="flex items-center gap-1.5" role="group" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} type="button" onClick={() => onChange(star)} aria-label={`${star} out of 5 stars`} aria-pressed={value === star} className="rounded-lg p-1.5 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-sky-500">
            <Star className={`h-7 w-7 ${star <= value ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />
          </button>
        ))}
        <span className="ml-2 text-xs text-slate-500">{value ? `${value}/5` : "Choose a rating"}</span>
      </div>
    </fieldset>
  );
}

export default function ReviewPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [source, setSource] = useState<"website" | "whatsapp" | "email">("website");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("name") || "";
    const service = params.get("service") || "";
    const channel = params.get("source");
    setSource(channel === "whatsapp" || channel === "email" ? channel : "website");
    setForm((current) => ({
      ...current,
      customer_name: name.slice(0, 100),
      service_type: serviceOptions.includes(service) ? service : "",
    }));
  }, []);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!form.overall_rating) return setError("Please choose an overall star rating.");
    setSubmitting(true);
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "We couldn't submit your review.");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#fffdf6] px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-semibold text-sky-700 hover:text-sky-800">← Back to Sparkly Space</Link>
        <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
          <div className="bg-[#04121d] px-6 py-9 text-center text-white sm:px-10">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
              <Heart className="h-7 w-7 fill-current" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-200">Sparkly Space</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Your feedback matters.</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-300">Thank you for choosing us. Tell us how we did — it only takes a couple of minutes.</p>
          </div>

          {submitted ? (
            <div className="px-6 py-14 text-center sm:px-10">
              <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
              <h2 className="mt-5 text-2xl font-bold text-slate-900">Thank you for your review!</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">Your feedback has been received. Our team will review it before anything is shared publicly.</p>
              <Link href="/" className="mt-7 inline-flex rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700">Return to Sparkly Space</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7 px-6 py-8 sm:px-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-slate-700">Your name *
                  <input required minLength={2} maxLength={100} value={form.customer_name} onChange={(e) => update("customer_name", e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100" placeholder="Name" />
                </label>
                <label className="block text-sm font-semibold text-slate-700">Email address <span className="font-normal text-slate-400">(optional)</span>
                  <input type="email" value={form.customer_email} onChange={(e) => update("customer_email", e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100" placeholder="you@example.com" />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-slate-700">Service received *
                  <select required value={form.service_type} onChange={(e) => update("service_type", e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100">
                    <option value="">Select a service</option>
                    {serviceOptions.map((service) => <option key={service}>{service}</option>)}
                  </select>
                </label>
                <label className="block text-sm font-semibold text-slate-700">Date of service <span className="font-normal text-slate-400">(optional)</span>
                  <input type="date" value={form.service_date} onChange={(e) => update("service_date", e.target.value)} max={new Date().toISOString().slice(0, 10)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100" />
                </label>
              </div>

              <div className="rounded-2xl bg-[#fffdf6] p-5">
                <RatingPicker label="Overall experience *" value={form.overall_rating} onChange={(v) => update("overall_rating", v)} />
                <div className="mt-5 grid gap-5 sm:grid-cols-3">
                  <RatingPicker label="Cleaning quality" value={form.cleaning_quality_rating} onChange={(v) => update("cleaning_quality_rating", v)} />
                  <RatingPicker label="Punctuality" value={form.punctuality_rating} onChange={(v) => update("punctuality_rating", v)} />
                  <RatingPicker label="Professionalism" value={form.professionalism_rating} onChange={(v) => update("professionalism_rating", v)} />
                </div>
              </div>

              <label className="block text-sm font-semibold text-slate-700">Tell us about your experience *
                <textarea required minLength={10} maxLength={2000} rows={5} value={form.review_text} onChange={(e) => update("review_text", e.target.value)} className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal leading-6 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100" placeholder="What did you like? Is there anything we could improve?" />
                <span className="mt-1 block text-right text-xs font-normal text-slate-400">{form.review_text.length}/2,000</span>
              </label>

              <fieldset>
                <legend className="text-sm font-semibold text-slate-700">Would you recommend Sparkly Space?</legend>
                <div className="mt-3 flex gap-3">
                  {[true, false].map((value) => <button key={String(value)} type="button" onClick={() => update("would_recommend", value)} className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${form.would_recommend === value ? "border-sky-600 bg-sky-50 text-sky-800" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>{value ? "Yes, definitely" : "Not yet"}</button>)}
                </div>
              </fieldset>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input type="checkbox" checked={form.permission_to_publish} onChange={(e) => update("permission_to_publish", e.target.checked)} className="mt-1 h-4 w-4 rounded border-slate-300 accent-sky-600" />
                I give Sparkly Space permission to display my review on its website. My review will remain private unless I tick this box and it is approved.
              </label>

              <input aria-hidden="true" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} className="hidden" />
              {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
              <button disabled={submitting} type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending your feedback…</> : "Submit my review"}
              </button>
              <p className="text-center text-xs leading-5 text-slate-400">Your details are used to manage your feedback. We never publish a review without your permission and our approval.</p>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
