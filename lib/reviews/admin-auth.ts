import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE = "sparklyspace_admin_session";
const SESSION_SECONDS = 60 * 60 * 12;

function signature(expiresAt: string, secret: string) {
  return createHmac("sha256", secret).update(expiresAt).digest("hex");
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function verifyAdminPassword(password: string) {
  const expected = process.env.SPARKLYSPACE_ADMIN_PASSWORD;
  return Boolean(expected && safeEqual(password, expected));
}

export function createAdminSession() {
  const secret = process.env.SPARKLYSPACE_ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  const expiresAt = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return { value: `${expiresAt}.${signature(expiresAt, secret)}`, maxAge: SESSION_SECONDS };
}

export function isAdminRequest(request: NextRequest) {
  const secret = process.env.SPARKLYSPACE_ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) return false;
  const value = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!value) return false;
  const [expiresAt, suppliedSignature, extra] = value.split(".");
  if (!expiresAt || !suppliedSignature || extra || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;
  return safeEqual(suppliedSignature, signature(expiresAt, secret));
}

export function hasReviewAdminSecrets() {
  return Boolean(
    process.env.SPARKLYSPACE_ADMIN_PASSWORD &&
    process.env.SPARKLYSPACE_ADMIN_SESSION_SECRET &&
    process.env.SPARKLYSPACE_ADMIN_SESSION_SECRET.length >= 32
  );
}
