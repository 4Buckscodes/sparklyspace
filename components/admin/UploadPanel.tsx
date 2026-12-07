"use client";

import React, { useRef, useState } from "react";
import { Camera, CheckCircle2, Loader2, Plus, ShieldAlert, X } from "lucide-react";
import { PHOTO_TAGS } from "@/lib/job-photos-shared";
import { formatBytes, prepareImage, type PreparedImage } from "@/lib/client-image";

type Mode = "single" | "pair";
type Slot = PreparedImage & { id: string; name: string; state: "ready" | "uploading" | "done" | "error"; error?: string };

const uid = () => Math.random().toString(36).slice(2);

async function toSlot(file: File): Promise<Slot> {
  const p = await prepareImage(file);
  return { ...p, id: uid(), name: file.name, state: "ready" };
}

const field =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200";

function Savings({ slot }: { slot: Slot }) {
  const saved = Math.max(0, Math.round((1 - slot.blob.size / slot.originalBytes) * 100));
  return (
    <span className="text-[11px] font-semibold text-emerald-700">
      {formatBytes(slot.originalBytes)} → {formatBytes(slot.blob.size)}
      {saved > 0 && ` (${saved}% lighter)`}
    </span>
  );
}

function PairSlot({
  label,
  slot,
  busy,
  onPick,
  onClear,
}: {
  label: string;
  slot: Slot | null;
  busy: boolean;
  onPick: (f: File) => void;
  onClear: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div>
      <p className="mb-1.5 text-sm font-bold text-slate-800">{label}</p>
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onPick(f);
          e.target.value = "";
        }}
      />
      {slot ? (
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={slot.previewUrl} alt={`${label} preview`} className="aspect-[3/4] w-full object-cover" />
          {!busy && (
            <button
              type="button"
              onClick={onClear}
              aria-label={`Remove ${label} photo`}
              className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/70 text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <div className="bg-white px-2.5 py-1.5"><Savings slot={slot} /></div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white text-slate-500 transition hover:border-sky-400 hover:text-sky-700 active:scale-[0.99]"
        >
          <Camera className="h-8 w-8" aria-hidden="true" />
          <span className="text-sm font-bold">Add {label.toLowerCase()} photo</span>
        </button>
      )}
    </div>
  );
}

export default function UploadPanel({ onUploaded }: { onUploaded: () => void }) {
  const [mode, setMode] = useState<Mode>("single");
  const [tag, setTag] = useState("");
  const [note, setNote] = useState("");
  const [label, setLabel] = useState("");
  const [singles, setSingles] = useState<Slot[]>([]);
  const [before, setBefore] = useState<Slot | null>(null);
  const [after, setAfter] = useState<Slot | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const picker = useRef<HTMLInputElement>(null);

  const addSingles = async (files: FileList | null) => {
    if (!files) return;
    setError(null);
    setSent(null);
    for (const file of Array.from(files)) {
      try {
        const slot = await toSlot(file);
        setSingles((s) => [...s, slot]);
      } catch {
        setError(`“${file.name}” couldn't be read as a photo. Try a different one.`);
      }
    }
  };

  const pickPair = async (which: "before" | "after", file: File) => {
    setError(null);
    setSent(null);
    try {
      const slot = await toSlot(file);
      (which === "before" ? setBefore : setAfter)(slot);
    } catch {
      setError("That file couldn't be read as a photo. Try a different one.");
    }
  };

  const post = async (form: FormData) => {
    const res = await fetch("/api/admin/photos", { method: "POST", body: form });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) throw new Error(data.error || "Upload failed. Please try again.");
  };

  const reset = () => {
    [...singles, before, after].forEach((s) => s && URL.revokeObjectURL(s.previewUrl));
    setSingles([]);
    setBefore(null);
    setAfter(null);
    setNote("");
    setLabel("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSent(null);
    if (!tag) return setError("Choose what type of job this was.");

    setBusy(true);
    try {
      if (mode === "pair") {
        if (!before || !after) throw new Error("Add both a before and an after photo.");
        if (!label.trim()) throw new Error("Say what was cleaned, e.g. “Oven, degreased”.");
        const form = new FormData();
        form.set("kind", "pair");
        form.set("tag", tag);
        form.set("label", label);
        form.set("before", before.blob, "before.jpg");
        form.set("after", after.blob, "after.jpg");
        form.set("originalBytes", `${before.originalBytes},${after.originalBytes}`);
        await post(form);
        setSent("Before & after sent. It'll go live once it's been checked.");
        reset();
      } else {
        if (singles.length === 0) throw new Error("Choose at least one photo.");
        let done = 0;
        for (const s of singles) {
          setSingles((list) => list.map((x) => (x.id === s.id ? { ...x, state: "uploading" } : x)));
          try {
            const form = new FormData();
            form.set("kind", "single");
            form.set("tag", tag);
            form.set("note", note);
            form.append("files", s.blob, "photo.jpg");
            form.set("originalBytes", String(s.originalBytes));
            await post(form);
            done++;
            setSingles((list) => list.map((x) => (x.id === s.id ? { ...x, state: "done" } : x)));
          } catch (err) {
            const message = err instanceof Error ? err.message : "Upload failed.";
            setSingles((list) => list.map((x) => (x.id === s.id ? { ...x, state: "error", error: message } : x)));
          }
        }
        if (done > 0) {
          setSent(`${done} photo${done === 1 ? "" : "s"} sent. They'll go live once checked.`);
          setSingles((list) => {
            list.filter((x) => x.state === "done").forEach((x) => URL.revokeObjectURL(x.previewUrl));
            return list.filter((x) => x.state !== "done");
          });
          if (done === singles.length) setNote("");
        }
        if (done < singles.length) setError("Some photos didn't upload. They're still here: press Send to try again.");
      }
      onUploaded();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const tabClass = (m: Mode) =>
    `flex-1 rounded-xl px-4 py-3 text-sm font-extrabold transition ${
      mode === m ? "bg-sky-600 text-white shadow" : "bg-white text-slate-600 ring-1 ring-slate-200"
    }`;

  return (
    <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-xl font-extrabold text-slate-900">Send photos of your work</h2>
      <p className="mt-1 text-sm text-slate-500">
        Photos are made smaller automatically, so there&rsquo;s no need to resize them first.
      </p>

      <div className="mt-4 flex gap-2" role="tablist" aria-label="Upload type">
        <button type="button" role="tab" aria-selected={mode === "single"} className={tabClass("single")} onClick={() => setMode("single")}>
          Photos
        </button>
        <button type="button" role="tab" aria-selected={mode === "pair"} className={tabClass("pair")} onClick={() => setMode("pair")}>
          Before &amp; after
        </button>
      </div>

      <div className="mt-5 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-slate-800">Type of job</span>
          <select value={tag} onChange={(e) => setTag(e.target.value)} className={field} required>
            <option value="">Choose…</option>
            {PHOTO_TAGS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        {mode === "pair" ? (
          <>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold text-slate-800">What was cleaned?</span>
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                maxLength={120}
                placeholder="e.g. Oven, degreased"
                className={field}
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <PairSlot label="Before" slot={before} busy={busy} onPick={(f) => pickPair("before", f)} onClear={() => setBefore(null)} />
              <PairSlot label="After" slot={after} busy={busy} onPick={(f) => pickPair("after", f)} onClear={() => setAfter(null)} />
            </div>
          </>
        ) : (
          <>
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold text-slate-800">
                What does it show? <span className="font-normal text-slate-400">(optional)</span>
              </span>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={240}
                placeholder="e.g. Oven racks and glass, degreased"
                className={field}
              />
            </label>

            <div>
              <input
                ref={picker}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  addSingles(e.target.files);
                  e.target.value = "";
                }}
              />
              {singles.length > 0 && (
                <ul className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {singles.map((s) => (
                    <li key={s.id} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.previewUrl} alt={s.name} className="aspect-square w-full object-cover" />
                        {s.state === "uploading" && (
                          <span className="absolute inset-0 flex items-center justify-center bg-white/70">
                            <Loader2 className="h-6 w-6 animate-spin text-sky-600" aria-label="Uploading" />
                          </span>
                        )}
                        {s.state === "error" && (
                          <span className="absolute inset-x-0 bottom-0 bg-red-600 px-1.5 py-1 text-[10px] font-bold text-white">
                            {s.error}
                          </span>
                        )}
                        {!busy && (
                          <button
                            type="button"
                            onClick={() => {
                              URL.revokeObjectURL(s.previewUrl);
                              setSingles((l) => l.filter((x) => x.id !== s.id));
                            }}
                            aria-label={`Remove ${s.name}`}
                            className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/70 text-white"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      <div className="px-1.5 py-1"><Savings slot={s} /></div>
                    </li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                onClick={() => picker.current?.click()}
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white py-6 text-sm font-bold text-slate-600 transition hover:border-sky-400 hover:text-sky-700 active:scale-[0.99] disabled:opacity-50"
              >
                {singles.length ? <Plus className="h-5 w-5" aria-hidden="true" /> : <Camera className="h-5 w-5" aria-hidden="true" />}
                {singles.length ? "Add more photos" : "Choose photos"}
              </button>
            </div>
          </>
        )}
      </div>

      <p className="mt-4 flex gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          Please keep customers&rsquo; privacy: no faces, house numbers, street names, number plates, letters or photos
          of personal items in shot.
        </span>
      </p>

      {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700">{error}</p>}
      {sent && (
        <p role="status" className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" /> {sent}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-6 py-3.5 text-base font-extrabold text-white shadow-md shadow-sky-200 transition hover:bg-sky-700 active:scale-[0.99] disabled:opacity-60"
      >
        {busy ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…</> : "Send for review"}
      </button>
    </form>
  );
}
