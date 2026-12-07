import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  createSessionToken,
  getRole,
  isAuthConfigured,
  roleForPassword,
  sessionCookieOptions,
} from "@/lib/admin-auth";
import { getPhotoStore } from "@/lib/job-photos";

const noStore = { "Cache-Control": "no-store" };

/** Who am I, and is the system set up? Drives what /admin/photos shows. */
export async function GET(request: NextRequest) {
  return NextResponse.json(
    {
      role: getRole(request),
      authConfigured: isAuthConfigured(),
      storage: getPhotoStore()?.kind ?? null,
    },
    { headers: noStore },
  );
}

export async function POST(request: NextRequest) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      { success: false, error: "Photo uploads are not set up yet. Passwords are missing on the server." },
      { status: 503, headers: noStore },
    );
  }
  const body = await request.json().catch(() => ({}));
  const role = roleForPassword(typeof body.password === "string" ? body.password : "");
  if (!role) {
    // A short delay makes password guessing slow without any extra infrastructure.
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ success: false, error: "That password isn't right." }, { status: 401, headers: noStore });
  }
  const res = NextResponse.json({ success: true, role }, { headers: noStore });
  res.cookies.set(SESSION_COOKIE, createSessionToken(role), sessionCookieOptions);
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true }, { headers: noStore });
  res.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
  return res;
}
