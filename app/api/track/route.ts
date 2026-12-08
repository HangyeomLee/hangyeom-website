import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { isAdmin } from "@/lib/auth";
import { cleanPath, deviceOf, isBot, referrerHost, visitorHash } from "@/lib/analytics";
import { createRateLimiter } from "@/lib/rate-limit";

// Generous per-instance cap; a page view beacon is tiny.
const limiter = createRateLimiter(120, 60_000);

/** Record one page view. Always answers 204 so the beacon never shows errors. */
export async function POST(req: Request) {
  const done = new NextResponse(null, { status: 204 });
  const supabase = getSupabase();
  const secret = process.env.AUTH_SECRET;
  if (!supabase || !secret) return done;

  const ua = req.headers.get("user-agent") ?? "";
  if (isBot(ua)) return done;
  // Don't count the site owner reading their own pages.
  if (await isAdmin()) return done;

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limiter.isBlocked(ip)) return done;
  limiter.recordFailure(ip); // used here as a plain counter

  let body: { path?: unknown; referrer?: unknown } = {};
  try {
    body = JSON.parse(await req.text());
  } catch {
    return done;
  }
  const path = cleanPath(body.path);
  if (!path) return done;

  const host = req.headers.get("host");
  const { error } = await supabase.from("page_views").insert({
    path,
    referrer_host: referrerHost(body.referrer, host),
    country: req.headers.get("x-vercel-ip-country")?.slice(0, 2) ?? null,
    device: deviceOf(ua),
    visitor_hash: visitorHash(ip, ua, secret),
  });
  if (error) console.error("page_views insert failed:", error.message);
  return done;
}
