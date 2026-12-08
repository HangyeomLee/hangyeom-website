export type SearchItem = {
  label: string;
  meta: string;
  href: string;
  external?: boolean;
  /** Extra text that should match but isn't shown (stack, body text, translation). */
  text?: string;
};

export type SearchHit = SearchItem & { snippet?: string; score: number };

function normalize(s: string) {
  return s.toLowerCase().normalize("NFKC");
}

/** Snippet of `text` around the first match, ~120 chars. */
function snippetAround(text: string, needle: string) {
  const at = normalize(text).indexOf(needle);
  if (at < 0) return undefined;
  const start = Math.max(0, at - 50);
  const end = Math.min(text.length, at + needle.length + 70);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

/**
 * Every word of the query must appear somewhere in the item. Title hits rank
 * above meta hits, which rank above body-text hits.
 */
export function searchItems(items: SearchItem[], query: string, limit = 12): SearchHit[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return items.slice(0, limit).map((i) => ({ ...i, score: 0 }));

  const hits: SearchHit[] = [];
  for (const item of items) {
    const label = normalize(item.label);
    const meta = normalize(item.meta);
    const text = normalize(item.text ?? "");
    let score = 0;
    let ok = true;
    for (const w of words) {
      if (label.includes(w)) score += label.startsWith(w) ? 12 : 8;
      else if (meta.includes(w)) score += 4;
      else if (text.includes(w)) score += 1;
      else {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    const titleHit = words.some((w) => label.includes(w));
    hits.push({
      ...item,
      score,
      snippet: titleHit || !item.text ? undefined : snippetAround(item.text, words[0]),
    });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
