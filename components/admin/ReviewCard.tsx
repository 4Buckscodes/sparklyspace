"use client";

import React, { useState } from "react";
import { Check, EyeOff, Loader2, Trash2, X } from "lucide-react";
import { PHOTO_TAGS } from "@/lib/job-photos-shared";
import { formatBytes } from "@/lib/client-image";
import type { PhotoView } from "@/lib/job-photos";

/** One thing to review: a single photo, or a before/after pair moving together. */
export interface ReviewItem {
  key: string;
  rows: PhotoView[]; // [single] or [before, after]
}

const field =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200";

async function call(url: string, method: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.error || "That didn't work. Please try again.");
}

function Img({ row, caption }: { row: PhotoView; caption?: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-slate-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={row.url} alt={row.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
      {caption && (
        <span className="absolute left-2 top-2 rounded-full bg-slate-950/70 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white">
          {caption}
        </span>
      )}
    </div>
  );
}

export default function ReviewCard({ item, onChanged }: { item: ReviewItem; onChanged: () => void }) {
  const isPair = item.rows.length === 2 && item.rows[0].group_id !== null;
  const before = item.rows.find((r) => r.role === "before");
  const after = item.rows.find((r) => r.role === "after");
  const first = item.rows[0];
  const status = first.status;

  const [tag, setTag] = useState(first.tag);
  const [title, setTitle] = useState(first.title);
  const [detail, setDetail] = useState(first.detail);
  const [alt, setAlt] = useState(first.alt);
  const [label, setLabel] = useState(first.label ?? "");
  const [slider, setSlider] = useState(first.pair_kind === "slider");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const total = item.rows.reduce((n, r) => n + r.bytes, 0);
  const originalTotal = item.rows.reduce((n, r) => n + r.original_bytes, 0);

  /** Save the edit fields, then optionally change status. */
  const save = async (nextStatus?: "pending" | "approved" | "rejected") => {
    setBusy(nextStatus ?? "save");
    setError(null);
    try {
      if (isPair) {
        const firstId = item.rows[0].id;
        await call(`/api/admin/photos/${firstId}`, "PATCH", {
          label: label.trim() || undefined,
          pair_kind: slider ? "slider" : "pair",
          ...(nextStatus ? { status: nextStatus } : {}),
        });
        for (const r of item.rows) {
          if (r.tag !== tag) await call(`/api/admin/photos/${r.id}`, "PATCH", { tag });
        }
      } else {
        await call(`/api/admin/photos/${first.id}`, "PATCH", {
          tag,
          title: title.trim() || first.title,
          detail,
          alt,
          ...(nextStatus ? { status: nextStatus } : {}),
        });
      }
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work.");
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    const what = isPair ? "this before & after pair" : "this photo";
    if (!window.confirm(`Delete ${what} for good?`)) return;
    setBusy("delete");
    setError(null);
    try {
      await call(`/api/admin/photos/${first.id}`, "DELETE");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't delete.");
      setBusy(null);
    }
  };

  const btn = "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-extrabold transition active:scale-[0.98] disabled:opacity-50";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
      <div className={`grid gap-3 ${isPair ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-[180px_1fr]"}`}>
        {isPair && before && after ? (
          <>
            <Img row={before} caption="Before" />
            <Img row={after} caption="After" />
          </>
        ) : (
          <Img row={first} />
        )}

        <div className={`space-y-2.5 ${isPair ? "col-span-2" : ""}`}>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-600">Type of job</span>
              <select value={tag} onChange={(e) => setTag(e.target.value)} className={field}>
                {PHOTO_TAGS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            {isPair ? (
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-slate-600">What was cleaned</span>
                <input value={label} onChange={(e) => setLabel(e.target.value)} maxLength={120} className={field} />
              </label>
            ) : (
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-slate-600">Headline (shown on the photo)</span>
                <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} className={field} />
              </label>
            )}
          </div>

          {isPair ? (
            <label className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
              <input type="checkbox" checked={slider} onChange={(e) => setSlider(e.target.checked)} className="mt-0.5 h-5 w-5 accent-sky-600" />
              <span>
                <strong>Use the drag slider.</strong> Only tick this if both photos were taken from the same spot at the
                same angle. Otherwise they show side by side.
              </span>
            </label>
          ) : (
            <>
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-slate-600">Description (shown in the gallery)</span>
                <input value={detail} onChange={(e) => setDetail(e.target.value)} maxLength={240} className={field} />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-slate-600">Alt text (for screen readers and Google)</span>
                <input value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={240} className={field} />
              </label>
            </>
          )}

          <p className="text-xs text-slate-500">
            Sent {new Date(first.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
            {" · "}
            {formatBytes(originalTotal)} → {formatBytes(total)}
            {" · "}
            {first.width}×{first.height}
          </p>

          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}

          <div className="flex flex-wrap gap-2 pt-1">
            {status !== "approved" && (
              <button type="button" disabled={!!busy} onClick={() => save("approved")} className={`${btn} bg-emerald-600 text-white hover:bg-emerald-700`}>
                {busy === "approved" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
                Approve &amp; publish
              </button>
            )}
            {status === "approved" && (
              <>
                <button type="button" disabled={!!busy} onClick={() => save()} className={`${btn} bg-sky-600 text-white hover:bg-sky-700`}>
                  {busy === "save" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
                  Save changes
                </button>
                <button type="button" disabled={!!busy} onClick={() => save("pending")} className={`${btn} bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50`}>
                  <EyeOff className="h-4 w-4" aria-hidden="true" /> Take offline
                </button>
              </>
            )}
            {status === "pending" && (
              <>
                <button type="button" disabled={!!busy} onClick={() => save()} className={`${btn} bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50`}>
                  {busy === "save" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />} Save edits
                </button>
                <button type="button" disabled={!!busy} onClick={() => save("rejected")} className={`${btn} bg-white text-amber-800 ring-1 ring-amber-300 hover:bg-amber-50`}>
                  <X className="h-4 w-4" aria-hidden="true" /> Don&rsquo;t use
                </button>
              </>
            )}
            {status === "rejected" && (
              <button type="button" disabled={!!busy} onClick={() => save("pending")} className={`${btn} bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50`}>
                Move back to waiting
              </button>
            )}
            <button type="button" disabled={!!busy} onClick={remove} className={`${btn} ml-auto bg-white text-red-700 ring-1 ring-red-200 hover:bg-red-50`}>
              {busy === "delete" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Trash2 className="h-4 w-4" aria-hidden="true" />}
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
