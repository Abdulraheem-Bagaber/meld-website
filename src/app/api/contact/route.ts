import { NextResponse } from "next/server";
import { deliverInquiry } from "@/lib/deliver-inquiry";
import { honeypot, invalidFields, readInquiry, type InquiryError, type InquiryField } from "@/lib/inquiry";

const MAX_BODY = 20_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/**
 * Best effort: counts live in memory, so each server instance has its own.
 * For strict limits, add a Vercel Firewall rule on this path. See README.
 */
const attempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string) {
  const now = Date.now();
  if (attempts.size > 1000) {
    for (const [k, v] of attempts) if (v.resetAt < now) attempts.delete(k);
  }
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const fail = (error: InquiryError, status: number, fields?: InquiryField[]) =>
  NextResponse.json({ ok: false, error, fields }, { status });

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients send none; browsers always do on POST.
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail("invalid", 403);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail("invalid", 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return fail("invalid", 400);
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("invalid", 400);
  }

  if (body[honeypot]) return fail("invalid", 400);

  const inquiry = readInquiry(body);
  const invalid = invalidFields(inquiry);
  if (invalid.length > 0) return fail("invalid", 422, invalid);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return fail("rate", 429);

  const result = await deliverInquiry(inquiry, body.locale === "ar" ? "ar" : "en");
  if (result === "unconfigured") return fail("unconfigured", 503);
  if (result === "failed") return fail("delivery", 502);
  return NextResponse.json({ ok: true });
}
