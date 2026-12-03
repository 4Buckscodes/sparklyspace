import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminSession, hasReviewAdminSecrets, verifyAdminPassword } from "@/lib/reviews/admin-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!hasReviewAdminSecrets()) {
    return NextResponse.json(
      { success: false, error: "Admin access is not configured. Add SPARKLYSPACE_ADMIN_PASSWORD and a 32+ character SPARKLYSPACE_ADMIN_SESSION_SECRET in Vercel." },
      { status: 503 }
    );
  }

  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  if (!body.password || !verifyAdminPassword(body.password)) {
    return NextResponse.json({ success: false, error: "Incorrect admin password." }, { status: 401 });
  }

  const session = createAdminSession();
  if (!session) return NextResponse.json({ success: false, error: "Admin session is not configured." }, { status: 503 });

  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
