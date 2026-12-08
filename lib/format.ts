// Dates are stored as UTC timestamps. Formatting them in the viewer's timezone
// made the server (UTC) and a browser in, say, Toronto disagree about the day,
// which is a hydration mismatch (React #418). Pin the zone so both agree.
export function formatDate(iso: string, locale: "en" | "ko" = "en") {
  return new Date(iso).toLocaleDateString(locale === "ko" ? "ko-KR" : "en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatShortDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", { timeZone: "UTC" });
}
