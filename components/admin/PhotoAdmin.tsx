"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ExternalLink, Loader2, LogOut } from "lucide-react";
import UploadPanel from "./UploadPanel";
import ReviewCard, { type ReviewItem } from "./ReviewCard";
import type { PhotoView } from "@/lib/job-photos";

type Role = "upload" | "review";
interface Session {
  role: Role | null;
  authConfigured: boolean;
  storage: "supabase" | "memory" | null;
}

const STATUS_LABEL = { pending: "Waiting for review", approved: "Live on the site", rejected: "Not used" } as const;
const STATUS_STYLE = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-slate-200 text-slate-600",
} as const;

/** Fold before/after rows that share a group into one reviewable item. */
function toItems(photos: PhotoView[]): ReviewItem[] {
  const items: ReviewItem[] = [];
  const seen = new Set<string>();
  for (const p of photos) {
    if (p.group_id) {
      if (seen.has(p.group_id)) continue;
      seen.add(p.group_id);
      const rows = photos
        .filter((r) => r.group_id === p.group_id)
        .sort((a) => (a.role === "before" ? -1 : 1));
      items.push({ key: p.group_id, rows });
    } else {
      items.push({ key: p.id, rows: [p] });
    }
  }
  return items;
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
      <h2 className="text-lg font-extrabold">{title}</h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function LoginForm({ onSignedIn }: { onSignedIn: () => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || "Couldn't sign in.");
      onSignedIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't sign in.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-extrabold text-slate-900">Sign in</h2>
      <p className="mt-1 text-sm text-slate-500">Enter the photo upload password.</p>
      <label className="mt-4 block">
        <span className="sr-only">Password</span>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-base focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          autoFocus
        />
      </label>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={busy || !password}
        className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 font-extrabold text-white transition hover:bg-sky-700 disabled:opacity-60"
      >
        {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Sign in
      </button>
    </form>
  );
}

export default function PhotoAdmin() {
  const [session, setSession] = useState<Session | null>(null);
  const [photos, setPhotos] = useState<PhotoView[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tab, setTab] = useState<"pending" | "approved" | "rejected">("pending");

  const loadSession = useCallback(async () => {
    const res = await fetch("/api/admin/login", { cache: "no-store" });
    setSession(await res.json());
  }, []);

  const loadPhotos = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/photos", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Couldn't load photos.");
      setPhotos(data.photos);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Couldn't load photos.");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSession();
  }, [loadSession]);

  const role = session?.role ?? null;
  const ready = Boolean(role && session?.storage);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (ready) loadPhotos();
  }, [ready, loadPhotos]);

  const items = useMemo(() => toItems(photos), [photos]);
  const byStatus = (s: string) => items.filter((i) => i.rows[0].status === s);
  const counts = { pending: byStatus("pending").length, approved: byStatus("approved").length, rejected: byStatus("rejected").length };

  const signOut = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setPhotos([]);
    loadSession();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-6 sm:py-10">
      <div className="mx-auto max-w-3xl space-y-5 px-4 sm:px-6">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Job photos</h1>
            <p className="mt-0.5 text-sm text-slate-500">
              {role === "review"
                ? "Check, tidy up and publish what the team sends in."
                : "Send in photos of finished jobs. We'll check them before they go on the site."}
            </p>
          </div>
          {role && (
            <button
              type="button"
              onClick={signOut}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 text-sm font-bold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
            </button>
          )}
        </header>

        {!session && (
          <p className="flex items-center gap-2 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading…</p>
        )}

        {session && !session.authConfigured && (
          <Notice title="Photo uploads aren't switched on yet">
            <p>
              Two passwords need adding to the website&rsquo;s settings first:{" "}
              <code className="rounded bg-amber-100 px-1">PHOTO_UPLOAD_PASSWORD</code> (for the team) and{" "}
              <code className="rounded bg-amber-100 px-1">PHOTO_REVIEW_PASSWORD</code> (for whoever approves photos).
            </p>
          </Notice>
        )}

        {session?.authConfigured && !role && <LoginForm onSignedIn={loadSession} />}

        {session?.authConfigured && role && !session.storage && (
          <Notice title="Photo storage isn't connected yet">
            <p>
              The website needs <code className="rounded bg-amber-100 px-1">SUPABASE_SERVICE_ROLE_KEY</code> set, and
              the photo database migration run in Supabase, before photos can be saved.
            </p>
          </Notice>
        )}

        {ready && session?.storage === "memory" && (
          <p className="rounded-xl bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-800">
            Local test mode: photos are kept in memory and vanish when the server restarts.
          </p>
        )}

        {ready && <UploadPanel onUploaded={loadPhotos} />}

        {ready && loadError && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700">{loadError}</p>}

        {ready && role === "review" && (
          <section aria-label="Review photos" className="space-y-3">
            <div className="flex gap-2 overflow-x-auto" role="tablist">
              {(["pending", "approved", "rejected"] as const).map((s) => (
                <button
                  key={s}
                  role="tab"
                  aria-selected={tab === s}
                  onClick={() => setTab(s)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-extrabold ${
                    tab === s ? "bg-slate-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
                  }`}
                >
                  {s === "pending" ? "To review" : s === "approved" ? "Live" : "Not used"} ({counts[s]})
                </button>
              ))}
              <a
                href="/gallery"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex shrink-0 items-center gap-1.5 self-center text-sm font-bold text-sky-700 hover:underline"
              >
                View gallery <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            {byStatus(tab).length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-500">
                {tab === "pending" ? "Nothing waiting. You're all caught up." : "Nothing here yet."}
              </p>
            ) : (
              byStatus(tab).map((item) => <ReviewCard key={item.key} item={item} onChanged={loadPhotos} />)
            )}
          </section>
        )}

        {ready && role === "upload" && (
          <section aria-label="Your recent uploads" className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">Sent so far</h2>
            {items.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-500">
                Nothing sent yet.
              </p>
            ) : (
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {items.map((item) => {
                  const r = item.rows[0];
                  return (
                    <li key={item.key} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={r.url} alt={r.alt} loading="lazy" className="aspect-square w-full object-cover" />
                        {item.rows.length === 2 && (
                          <span className="absolute left-1.5 top-1.5 rounded-full bg-slate-950/70 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
                            Before &amp; after
                          </span>
                        )}
                      </div>
                      <p className={`px-2 py-1.5 text-[11px] font-bold ${STATUS_STYLE[r.status]}`}>{STATUS_LABEL[r.status]}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
