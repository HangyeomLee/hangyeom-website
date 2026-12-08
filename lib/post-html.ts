export type TocItem = { id: string; text: string; level: 2 | 3 };

function headingId(text: string, used: Set<string>) {
  let base = text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9가-힣\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60) || "section";
  if (/^\d/.test(base)) base = `s-${base}`;
  let id = base;
  for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
  used.add(id);
  return id;
}

/**
 * Give h2/h3 headings ids (for anchors and the table of contents). Runs on
 * already-sanitized HTML; the ids are derived from heading text only.
 */
export function addHeadingIds(html: string, prefix = ""): { html: string; toc: TocItem[] } {
  const used = new Set<string>();
  const toc: TocItem[] = [];
  const out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, level: string, inner: string) => {
    const id = prefix + headingId(inner, used);
    const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    toc.push({ id, text, level: Number(level) as 2 | 3 });
    return `<h${level} id="${id}">${inner}<a class="heading-anchor" href="#${id}" aria-label="Link to this section">#</a></h${level}>`;
  });
  return { html: out, toc };
}
