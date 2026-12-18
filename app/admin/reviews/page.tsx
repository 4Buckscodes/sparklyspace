"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Check, CheckCircle2, Copy, ExternalLink, LogOut, MessageCircle, RefreshCw, Send, ShieldCheck, Star } from "lucide-react";

type Review = {
  id: string;
  customer_name: string;
  customer_email: string | null;
  service_type: string;
  service_date: string | null;
  overall_rating: number;
  cleaning_quality_rating: number | null;
  punctuality_rating: number | null;
  professionalism_rating: number | null;
  would_recommend: boolean;
  review_text: string;
  permission_to_publish: boolean;
  status: "pending" | "published" | "hidden";
  source: string;
  created_at: string;
};

type Summary = { total: number; average: number; pending: number; published: number };
const emptySummary: Summary = { total: 0, average: 0, pending: 0, published: 0 };

export default function AdminReviewsPage() {
  const [password, setPassword] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [summary, setSummary] = useState<Summary>(emptySummary);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [service, setService] = useState("Regular domestic cleaning");
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => { setOrigin(window.location.origin); }, []);

  const reviewLink = useMemo(() => {
    if (!origin) return "";
    const params = new URLSearchParams({ name: customerName, service });
    return `${origin}/review?${params.toString()}`;
  }, [customerName, service, origin]);

  async function loadReviews(nextFilter = filter) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/reviews?status=${encodeURIComponent(nextFilter)}`, { cache: "no-store" });
      const result = await response.json();
      if (response.status === 401) { setSignedIn(false); throw new Error(result.error || "Please sign in again."); }
      if (!response.ok || !result.success) throw new Error(result.error || "Could not load reviews.");
      setReviews(result.reviews || []);
      setSummary(result.summary || emptySummary);
      setSignedIn(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load reviews.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (signedIn) void loadReviews(filter); }, [filter, signedIn]);

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/reviews/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Sign-in failed.");
      setSignedIn(true);
      await loadReviews("all");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally { setLoading(false); }
  }

  async function changeStatus(review: Review, status: Review["status"]) {
    setError("");
    try {
      const response = await fetch("/api/admin/reviews", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: review.id, status }) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Could not update review.");
      setNotice(status === "published" ? "Review published." : status === "hidden" ? "Review hidden." : "Review returned to pending.");
      await loadReviews(filter);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not update review."); }
  }

  async function signOut() {
    await fetch("/api/admin/reviews/login", { method: "DELETE" });
    setSignedIn(false);
    setPassword("");
    setReviews([]);
  }

  async function copyLink() {
    if (!reviewLink) return;
    await navigator.clipboard.writeText(reviewLink);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const invitationText = `Hi ${customerName || "there"}, thank you for choosing Sparkly Space. We'd really appreciate a few minutes of your time to share feedback about your ${service.toLowerCase()}. Please leave your review here: ${reviewLink} Thank you!`;

  const openWhatsApp = () => {
    const phone = customerPhone.replace(/\D/g, "");
    if (!phone) { setError("Add the customer's phone number, including country code, before opening WhatsApp."); return; }
    const url = new URL(reviewLink);
    url.searchParams.set("source", "whatsapp");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(invitationText.replace(reviewLink, url.toString()))}`, "_blank", "noopener,noreferrer");
  };

  const openEmail = () => {
    if (!customerEmail) { setError("Add the customer's email address before opening an email."); return; }
    const emailUrl = reviewLink ? new URL(reviewLink) : null;
    emailUrl?.searchParams.set("source", "email");
    const link = emailUrl?.toString() || "";
    const body = `Hi ${customerName || "there"},\n\nThank you for choosing Sparkly Space. We'd really appreciate a few minutes of your time to share feedback about your ${service.toLowerCase()}.\n\nPlease leave your review here: ${link}\n\nThank you,\nSparkly Space`;
    window.location.href = `mailto:${encodeURIComponent(customerEmail)}?subject=${encodeURIComponent("How was your Sparkly Space clean?")}&body=${encodeURIComponent(body)}`;
  };

  if (!signedIn) {
    return (
      <main className="min-h-screen bg-[#fffdf6] px-4 py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-700"><ShieldCheck className="h-7 w-7" /></div>
          <p className="mt-5 text-center text-xs font-bold uppercase tracking-[0.22em] text-sky-700">Sparkly Space</p>
          <h1 className="mt-2 text-center text-2xl font-extrabold text-slate-900">Review management</h1>
          <p className="mt-2 text-center text-sm text-slate-500">Sign in to manage customer feedback and review requests.</p>
          <form onSubmit={signIn} className="mt-7 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">Admin password
              <input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-100" />
            </label>
            {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
            <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-60">{loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Sign in"}</button>
          </form>
          <a href="/" className="mt-5 block text-center text-sm font-semibold text-slate-500 hover:text-sky-700">Back to website</a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <header className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Sparkly Space · Admin</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Service reviews</h1>
            <p className="mt-1 text-sm text-slate-500">Moderate feedback and invite customers to share their experience.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => loadReviews(filter)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh</button>
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </header>

        {error && <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
        {notice && <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"><span>{notice}</span><button onClick={() => setNotice("")}>Dismiss</button></div>}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Reviews", summary.total.toString(), "Total received"],
            ["Average rating", summary.average.toFixed(1), "Out of 5 stars"],
            ["Awaiting review", summary.pending.toString(), "Pending moderation"],
            ["Published", summary.published.toString(), "Approved for website"],
          ].map(([label, value, note]) => <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm font-semibold text-slate-500">{label}</p><p className="mt-2 text-3xl font-extrabold text-slate-900">{value}</p><p className="mt-1 text-xs text-slate-400">{note}</p></div>)}
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2"><Send className="h-5 w-5 text-sky-600" /><h2 className="text-lg font-bold text-slate-900">Invite a customer</h2></div>
            <p className="mt-1 text-sm text-slate-500">Prepare a personal review link and send it through WhatsApp or email.</p>
            <div className="mt-5 space-y-4">
              <label className="block text-sm font-semibold text-slate-700">Customer name
                <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Customer name" className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal outline-none focus:border-sky-500" />
              </label>
              <label className="block text-sm font-semibold text-slate-700">Service received
                <select value={service} onChange={(e) => setService(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-normal">
                  {["Regular domestic cleaning", "Deep cleaning", "End of tenancy cleaning", "Office / commercial cleaning", "Airbnb / holiday let cleaning", "Other"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block text-sm font-semibold text-slate-700">WhatsApp number <span className="font-normal text-slate-400">(include country code)</span>
                <input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="447552427880" className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal" />
              </label>
              <label className="block text-sm font-semibold text-slate-700">Email address
                <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="customer@example.com" className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal" />
              </label>
              <div className="break-all rounded-xl bg-slate-50 p-3 text-xs text-slate-500">{reviewLink || "Your review link will appear here."}</div>
              <div className="grid gap-2 sm:grid-cols-3">
                <button onClick={openWhatsApp} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-3 text-sm font-bold text-white hover:bg-emerald-700"><MessageCircle className="h-4 w-4" /> WhatsApp</button>
                <button onClick={openEmail} className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-3 py-3 text-sm font-bold text-white hover:bg-sky-700"><Send className="h-4 w-4" /> Email</button>
                <button onClick={copyLink} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy link"}</button>
              </div>
              <p className="text-xs leading-5 text-slate-400">WhatsApp and email open a pre-written message for you to send. Automatic sending after a booking is completed needs a connected messaging provider.</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div><h2 className="text-lg font-bold text-slate-900">Customer feedback</h2><p className="text-sm text-slate-500">Approve reviews before they appear publicly.</p></div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"><option value="all">All reviews</option><option value="pending">Pending</option><option value="published">Published</option><option value="hidden">Hidden</option></select>
            </div>
            <div className="mt-5 space-y-4">
              {loading ? <div className="py-12 text-center text-sm text-slate-400"><RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin" />Loading reviews…</div> : reviews.length === 0 ? <div className="rounded-2xl bg-slate-50 px-5 py-12 text-center text-sm text-slate-500">No reviews in this view yet.</div> : reviews.map((review) => (
                <article key={review.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><h3 className="font-bold text-slate-900">{review.customer_name}</h3><p className="mt-0.5 text-xs text-slate-500">{review.service_type} · {new Date(review.created_at).toLocaleDateString("en-GB")}</p></div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${review.status === "published" ? "bg-emerald-50 text-emerald-700" : review.status === "pending" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{review.status}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-1" aria-label={`${review.overall_rating} out of 5 stars`}>{[1,2,3,4,5].map((star) => <Star key={star} className={`h-4 w-4 ${star <= review.overall_rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`} />)}</div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">{review.review_text}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-400">{review.permission_to_publish ? "Publication consent given" : "No publication consent"} · via {review.source}</span>
                    <div className="flex flex-wrap gap-2">
                      {review.status !== "published" && review.permission_to_publish && <button onClick={() => changeStatus(review, "published")} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> Publish</button>}
                      {review.status !== "hidden" && <button onClick={() => changeStatus(review, "hidden")} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Hide</button>}
                      {review.status !== "pending" && <button onClick={() => changeStatus(review, "pending")} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Return to pending</button>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <p className="text-center text-xs text-slate-400"><a href="/review" className="inline-flex items-center gap-1 hover:text-sky-700">Open customer review page <ExternalLink className="h-3 w-3" /></a></p>
      </div>
    </main>
  );
}
