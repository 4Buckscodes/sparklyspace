import { createHash, createHmac, timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";

/**
 * Two-level password gate for /admin/photos.
 *
 *  - "upload"  (staff):    can send photos in and see their status.
 *  - "review"  (reviewer): can also edit, approve, reject and delete.
 *
 * Passwords live in env vars, never in code:
 *   PHOTO_UPLOAD_PASSWORD, PHOTO_REVIEW_PASSWORD
 * The session cookie is an HMAC-signed, HttpOnly token. It is keyed from both
 * passwords, so changing either one signs everyone out.
 */

export type AdminRole = "upload" | "review";

export const SESSION_COOKIE = "ss_photo_admin";
const SESSION_DAYS = 14;

const uploadPassword = () => process.env.PHOTO_UPLOAD_PASSWORD || "";
const reviewPassword = () => process.env.PHOTO_REVIEW_PASSWORD || "";

export const isAuthConfigured = () => Boolean(uploadPassword() && reviewPassword());

const sha = (s: string) => createHash("sha256").update(s).digest();

/** Constant-time string comparison. */
function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(sha(a), sha(b));
}

const signingKey = () => sha(`ss-photo-admin:${uploadPassword()}:${reviewPassword()}`);

const sign = (payload: string) =>
  createHmac("sha256", signingKey()).update(payload).digest("base64url");

/** Which role (if any) does this password unlock? Review wins if both match. */
export function roleForPassword(password: string): AdminRole | null {
  if (!isAuthConfigured() || !password) return null;
  if (safeEqual(password, reviewPassword())) return "review";
  if (safeEqual(password, uploadPassword())) return "upload";
  return null;
}

export function createSessionToken(role: AdminRole, now = Date.now()): string {
  const expires = now + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = `${role}.${expires}`;
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token: string | undefined, now = Date.now()): AdminRole | null {
  if (!token || !isAuthConfigured()) return null;
  const [role, expires, signature] = token.split(".");
  if (!role || !expires || !signature) return null;
  if (role !== "upload" && role !== "review") return null;
  const expected = sign(`${role}.${expires}`);
  if (signature.length !== expected.length || !safeEqual(signature, expected)) return null;
  if (!Number.isFinite(Number(expires)) || Number(expires) < now) return null;
  return role;
}

export function getRole(request: NextRequest): AdminRole | null {
  return readSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: SESSION_DAYS * 24 * 60 * 60,
};
