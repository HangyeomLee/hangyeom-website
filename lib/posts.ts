import "server-only";
import { cache } from "react";
import { getSupabase } from "./supabase";

export type Lang = "en" | "ko";

export type PostTranslation = {
  title: string;
  content: string;
  excerpt: string;
  model: string;
  translatedAt: string;
  sourceHash?: string;
};

export type PostRow = {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string | null;
  categoryId: string | null;
  /** Language the original title/content is written in. */
  lang: Lang;
  translations: Partial<Record<Lang, PostTranslation>>;
  translationStatus: string | null;
  translationError: string | null;
};

export type PostListItem = Omit<PostRow, "content" | "translations"> & {
  readingTimeMinutes: number;
  /** Languages this post can be read in, original first. */
  languages: Lang[];
  /** Translated titles, for showing the reader's language in lists. */
  titles: Partial<Record<Lang, string>>;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  color: string | null;
};

export function readingTimeMinutes(content: string) {
  const text = content.replace(/<[^>]+>/g, " ");
  // Korean reads by syllable, not by space-separated word (~500 syllables/min).
  const hangul = (text.match(/[가-힣]/g) ?? []).length;
  const words = text.replace(/[가-힣]/g, "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200 + hangul / 500));
}

/** Plain text of a post body, for search and feeds. */
export function htmlToText(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractExcerpt(content: string) {
  const text = content.trim().startsWith("<")
    ? content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
    : content.replace(/#{1,6}\s+/g, "").replace(/\*\*|__|~~|`/g, "").replace(/\n+/g, " ").trim();
  return text.slice(0, 180);
}

// Shape of a `posts` row as Supabase returns it (snake_case columns).
export type PostDbRow = {
  id: string;
  slug: string;
  title: string;
  content: string | null;
  excerpt: string | null;
  tags: string[] | null;
  published: boolean;
  created_at: string;
  updated_at: string | null;
  category_id: string | null;
  // Added by 2026_12_bilingual_ideas_analytics.sql; optional so the site keeps
  // working against a database that hasn't been migrated yet.
  lang?: string | null;
  translations?: Record<string, PostTranslation> | null;
  translation_status?: string | null;
  translation_error?: string | null;
};

export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "ko";
}

export function normalize(row: PostDbRow): PostRow {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    content: row.content ?? "",
    excerpt: row.excerpt ?? "",
    tags: row.tags ?? [],
    published: row.published,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    categoryId: row.category_id,
    lang: isLang(row.lang) ? row.lang : "en",
    translations: row.translations ?? {},
    translationStatus: row.translation_status ?? null,
    translationError: row.translation_error ?? null,
  };
}

export function normalizeForList(row: PostDbRow): PostListItem {
  const { content, translations, ...rest } = normalize(row);
  const other = (Object.keys(translations) as Lang[]).filter((l) => l !== rest.lang && translations[l]?.content);
  const titles: Partial<Record<Lang, string>> = { [rest.lang]: rest.title };
  for (const l of other) titles[l] = translations[l]!.title;
  return {
    ...rest,
    readingTimeMinutes: readingTimeMinutes(content),
    languages: [rest.lang, ...other],
    titles,
  };
}

export async function getPublishedPosts(): Promise<PostListItem[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(normalizeForList);
}

// cache() dedupes the generateMetadata + page render calls within one request.
export const getPostBySlug = cache(async (slug: string): Promise<PostRow | null> => {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error || !data) return null;
  return normalize(data);
});

export async function getCategories(): Promise<Category[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return data ?? [];
}
