// CSRF defense in depth for cookie-authenticated mutations (the session cookie
// is already SameSite=lax). Browsers send Origin on POST/PUT/DELETE; a request
// without one is not a browser form/fetch, so it carries no CSRF risk.
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host.split(",")[0].trim();
  } catch {
    return false;
  }
}
