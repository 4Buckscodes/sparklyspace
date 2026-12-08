"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Camera, Loader2, LogOut } from "lucide-react";
import LoginForm from "./LoginForm";

type Role = "upload" | "review";
interface Session {
  role: Role | null;
  authConfigured: boolean;
}

export default function AdminHome() {
  const [session, setSession] = useState<Session | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/login", { cache: "no-store" });
      setSession(await res.json());
    } catch {
      setSession({ role: null, authConfigured: false });
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const signOut = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setSession({ role: null, authConfigured: true });
  };

  const role = session?.role ?? null;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6 flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Sparkly Space admin</h1>
            <p className="mt-1 text-sm text-slate-500">
              {role === "review" ? "Signed in as owner." : role === "upload" ? "Signed in as staff." : "Staff and owner sign-in."}
            </p>
          </div>
          {role && (
            <button
              type="button"
              onClick={signOut}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
            </button>
          )}
        </header>

        {!session && (
          <div className="flex justify-center py-16 text-slate-500">
            <Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" />
          </div>
        )}

        {session && !session.authConfigured && (
          <p className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
            Admin sign-in isn&apos;t set up yet. The site owner needs to add the two admin passwords in the hosting settings.
          </p>
        )}

        {session && session.authConfigured && !role && (
          <LoginForm onSignedIn={load} hint="Use the password you were given. Staff and the owner have different passwords." />
        )}

        {role && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/admin/photos"
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-sky-400 hover:shadow-md"
            >
              <Camera className="h-7 w-7 text-sky-600" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-extrabold text-slate-900">Job photos</h2>
              <p className="mt-1 text-sm text-slate-500">
                {role === "review" ? "Review, edit and approve uploaded photos." : "Upload before and after photos."}
              </p>
            </Link>
            {role === "review" && (
              <Link
                href="/admin/calendar"
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-sky-400 hover:shadow-md"
              >
                <CalendarDays className="h-7 w-7 text-sky-600" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-extrabold text-slate-900">Booking calendar</h2>
                <p className="mt-1 text-sm text-slate-500">See and manage bookings, and get the calendar link.</p>
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
