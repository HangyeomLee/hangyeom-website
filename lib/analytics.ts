import crypto from "crypto";

const BOT_RE =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|slack|headless|lighthouse|pagespeed|vercel-screenshot|python-requests|curl|wget|axios|node-fetch|go-http|playwright|puppeteer/i;

export function isBot(userAgent: string) {
  return !userAgent || BOT_RE.test(userAgent);
}

export function deviceOf(userAgent: string): "mobile" | "tablet" | "desktop" {
  if (/ipad|tablet|(android(?!.*mobile))/i.test(userAgent)) return "tablet";
  if (/mobi|iphone|android/i.test(userAgent)) return "mobile";
  return "desktop";
}

/**
 * Identifies a visitor for one UTC day without storing who they are: the salt
 * changes daily, so hashes can't be linked across days or reversed to an IP.
 */
export function visitorHash(ip: string, userAgent: string, secret: string, now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  return crypto.createHash("sha256").update(`${day}|${secret}|${ip}|${userAgent}`).digest("hex").slice(0, 24);
}

/** Path to record: same-site paths only, no query string, bounded length. */
export function cleanPath(input: unknown): string | null {
  if (typeof input !== "string" || !input.startsWith("/") || input.startsWith("//")) return null;
  const path = input.split(/[?#]/)[0].slice(0, 200);
  if (path.startsWith("/admin") || path.startsWith("/api")) return null;
  return path;
}

/** External referrer host, or null for direct visits and internal navigation. */
export function referrerHost(referrer: unknown, ownHost: string | null): string | null {
  if (typeof referrer !== "string" || !referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (ownHost && host === ownHost.replace(/^www\./, "")) return null;
    return host.slice(0, 100);
  } catch {
    return null;
  }
}
