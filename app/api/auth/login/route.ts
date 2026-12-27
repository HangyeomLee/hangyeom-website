import { NextResponse } from "next/server";
import { ADMIN_COOKIE, SESSION_MAX_AGE, checkPassword, createSessionToken } from "@/lib/auth";
import { createRateLimiter } from "@/lib/rate-limit";
import { isSameOrigin } from "@/lib/origin";

// 5 failures / 15 min per IP. Per-instance best-effort (in-memory, not shared
// across serverless instances); Upstash Redis would be the durable upgrade.
const limiter = createRateLimiter(5, 15 * 60_000);
const FAILURE_DELAY_MS = 500;

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const ip = clientIp(req);
  if (limiter.isBlocked(ip)) {
    return NextResponse.json({ error: "too many attempts" }, { status: 429, headers: { "Retry-After": "900" } });
  }

  const { password } = await req.json().catch(() => ({ password: "" }));

  if (!checkPassword(typeof password === "string" ? password : "")) {
    limiter.recordFailure(ip);
    await new Promise((r) => setTimeout(r, FAILURE_DELAY_MS));
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  limiter.reset(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
