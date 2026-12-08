export type Idea = {
  id: string;
  title: string;
  notes: string;
  tags: string[];
  postSlug: string | null;
  createdAt: string;
  updatedAt: string;
};

export type IdeaDbRow = {
  id: string;
  title: string;
  notes: string | null;
  tags: string[] | null;
  post_slug: string | null;
  created_at: string;
  updated_at: string;
};

export function normalizeIdea(row: IdeaDbRow): Idea {
  return {
    id: row.id,
    title: row.title,
    notes: row.notes ?? "",
    tags: row.tags ?? [],
    postSlug: row.post_slug,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Validate an idea payload; returns the columns to write or an error. */
export function ideaInput(body: unknown, partial = false):
  | { ok: true; value: Record<string, unknown> }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "invalid body" };
  const b = body as Record<string, unknown>;
  const value: Record<string, unknown> = {};
  if (b.title !== undefined || !partial) {
    if (typeof b.title !== "string" || !b.title.trim()) return { ok: false, error: "title required" };
    value.title = b.title.trim().slice(0, 300);
  }
  if (b.notes !== undefined) {
    if (typeof b.notes !== "string") return { ok: false, error: "notes must be text" };
    value.notes = b.notes.slice(0, 20_000);
  }
  if (b.tags !== undefined) {
    if (!Array.isArray(b.tags) || !b.tags.every((t) => typeof t === "string")) {
      return { ok: false, error: "tags must be a list of text" };
    }
    value.tags = (b.tags as string[]).map((t) => t.trim()).filter(Boolean).slice(0, 20);
  }
  if (b.postSlug !== undefined) {
    if (b.postSlug !== null && typeof b.postSlug !== "string") return { ok: false, error: "invalid postSlug" };
    value.post_slug = b.postSlug;
  }
  return { ok: true, value };
}
