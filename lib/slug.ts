/**
 * URL slug from a title. Non-Latin titles (Korean) used to collapse to
 * fragments like "--1-mwzd3lej"; now anything without enough Latin text falls
 * back to "post-<id>", and a custom slug can be passed instead.
 */
export function slugify(title: string, suffix = Date.now().toString(36)) {
  const base = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
  const letters = base.replace(/[^a-z]/g, "").length;
  return letters >= 3 ? `${base}-${suffix}` : `post-${suffix}`;
}

/** Validate a slug the author typed. Returns the cleaned slug or null. */
export function cleanCustomSlug(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const s = input.trim().toLowerCase();
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 100 ? s : null;
}
