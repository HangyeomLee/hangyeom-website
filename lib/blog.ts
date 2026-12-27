import "server-only";
import { unstable_cache } from "next/cache";
import seedPosts from "@/content/posts.json";
import type { IncidentRow } from "@/components/IncidentList";
import { postTags } from "./content";
import type { Lang } from "./i18n";
import { postTitle, tagLabel } from "./localized";
import { htmlToText, isLang, readingTimeMinutes, type PostDbRow, type PostTranslation } from "./posts";
import { sanitizePostHtml } from "./sanitize";
import { getSupabase } from "./supabase";

// 공개 페이지가 쓰는 블로그 데이터. 글은 Supabase(posts, categories)에서 읽어요.
// Supabase 키가 없는 곳(로컬, CI)에서만 content/posts.json 을 대신 써요.

export type Category = "dev" | "books" | "thoughts";
export const categoryLabel: Record<Category, { en: string; ko: string }> = {
  dev: { en: "Dev log", ko: "개발 기록" },
  books: { en: "Books", ko: "책" },
  thoughts: { en: "Thoughts", ko: "생각" },
};

type Version = { title: string; html: string; machineTranslated: boolean };
export type Post = {
  slug: string;
  date: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  category: Category;
  /** 원문 언어 */
  lang: Lang;
  versions: Partial<Record<Lang, Version>>;
};

export const POSTS_TAG = "posts";
const HANGUL = /[가-힣]/;

/** "영어 <hr> 한국어"로 한 본문에 두 언어가 든 글을 나눠요. 그냥 구분선으로 쓴 <hr>은 건드리지 않아요. */
export function splitBilingual(html: string): { en: string; ko: string } | null {
  for (const m of html.matchAll(/<hr\s*\/?>/gi)) {
    const before = html.slice(0, m.index);
    const after = html.slice(m.index + m[0].length);
    // 편집기가 넣은 빈 문단은 건너뛰고, 글자가 있는 첫 문단을 봐요.
    const firstBlock = [...after.matchAll(/<(p|h[1-4])[^>]*>([\s\S]*?)<\/\1>/gi)].map((b) => htmlToText(b[2])).find(Boolean) ?? "";
    if (HANGUL.test(firstBlock) && !HANGUL.test(htmlToText(before).slice(0, 200))) return { en: before, ko: after };
  }
  return null;
}

/** 두 언어를 문단마다 번갈아 쓴 글인지 봐요. 나눌 수 없으니 두 언어 화면에 같은 본문을 보여 줘요. */
function isMixed(html: string) {
  const text = htmlToText(html);
  return (text.match(/[가-힣]/g) ?? []).length > 100 && (text.match(/[A-Za-z]/g) ?? []).length > 400;
}

/** 관리자에서 만든 카테고리를 사이트의 세 칸(개발 기록, 책, 생각)에 맞춰요. */
export function categoryOf(slug: string | null, lang: Lang): Category {
  if (slug) {
    if (/book|reading|책|독서/i.test(slug)) return "books";
    if (/dev|code|engineering|개발/i.test(slug)) return "dev";
    return "thoughts";
  }
  // 카테고리를 안 고른 글: 한국어 글은 에세이, 영어 글은 개발 기록으로 봐요.
  return lang === "ko" ? "thoughts" : "dev";
}

export function toPost(row: PostDbRow, categorySlug: string | null): Post {
  const content = row.content ?? "";
  // 마이그레이션 전에는 lang 칸이 없어서 제목으로 알아내요.
  const lang: Lang = isLang(row.lang) ? row.lang : HANGUL.test(row.title) ? "ko" : "en";
  const versions: Post["versions"] = {};
  const add = (l: Lang, title: string, html: string, machineTranslated = false) => {
    versions[l] = { title, html: sanitizePostHtml(html), machineTranslated };
  };
  const halves = lang === "en" ? splitBilingual(content) : null;
  if (halves) {
    add("en", row.title, halves.en);
    add("ko", postTitle(row.slug, row.title, "ko"), halves.ko);
  } else {
    add(lang, row.title, content);
    if (isMixed(content)) add(lang === "en" ? "ko" : "en", row.title, content);
  }
  for (const [l, t] of Object.entries(row.translations ?? {}) as [string, PostTranslation][]) {
    if (!isLang(l) || l === lang || !t?.content) continue;
    // 옮길 때 제목이 없어 원문 제목이 들어간 글은 lib/content.ko.ts 의 제목을 써요.
    const title = t.title && t.title !== row.title ? t.title : postTitle(row.slug, row.title, l);
    add(l, title, t.content, t.model !== "original");
  }
  return {
    slug: row.slug,
    date: new Date(row.created_at).toISOString().slice(0, 10),
    publishedAt: row.created_at,
    updatedAt: row.updated_at ?? row.created_at,
    tags: row.tags ?? [],
    category: categoryOf(categorySlug, lang),
    lang,
    versions,
  };
}

function seedRows(): Post[] {
  return seedPosts.map((p) =>
    toPost(
      {
        id: p.slug, slug: p.slug, title: p.title, content: p.html, excerpt: null, tags: null, published: true,
        created_at: `${p.date}T12:00:00Z`, updated_at: null, category_id: null,
      },
      "develop",
    ),
  );
}

// 페이지가 언어 쿠키를 읽어 매번 새로 그려지므로, DB 결과는 1분 동안 재사용해요.
// 관리자에서 글을 고치면 POSTS_TAG 로 바로 비워요. 오류는 캐시되지 않아요.
const loadPosts = unstable_cache(
  async (): Promise<Post[]> => {
    const supabase = getSupabase();
    if (!supabase) return [];
    const [posts, categories] = await Promise.all([
      supabase.from("posts").select("*").eq("published", true).order("created_at", { ascending: false }),
      supabase.from("categories").select("id, slug"),
    ]);
    if (posts.error) throw new Error(posts.error.message);
    const slugById = new Map((categories.data ?? []).map((c) => [c.id as string, c.slug as string]));
    return (posts.data as PostDbRow[]).map((row) => toPost(row, slugById.get(row.category_id ?? "") ?? null));
  },
  ["public-posts-v1"],
  { tags: [POSTS_TAG], revalidate: 60 },
);

/** 공개 글 전부, 최신순. Supabase 오류는 그대로 던져요. */
export async function getAllPosts(): Promise<Post[]> {
  const posts = getSupabase() ? await loadPosts() : seedRows();
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** 글이 주인공이 아닌 페이지용: Supabase가 잠깐 안 돼도 페이지는 떠요. */
export async function getAllPostsSafe(): Promise<Post[]> {
  try {
    return await getAllPosts();
  } catch (e) {
    console.error("posts unavailable:", e);
    return [];
  }
}

const has = (p: Post, lang: Lang) => Boolean(p.versions[lang]);
const pick = (p: Post, lang: Lang) => {
  const bodyLang = has(p, lang) ? lang : p.lang;
  return { bodyLang, ...p.versions[bodyLang]! };
};
const tagOf = (slug: string) => postTags[slug] ?? "NOTE";

// 사고 번호(INC-)는 개발 기록에만 붙여요. 에세이는 사고가 아니니까요.
function incidentIds(all: Post[]) {
  const dev = all.filter((p) => p.category === "dev");
  return new Map(dev.map((p, i) => [p.slug, `INC-${String(dev.length - i).padStart(3, "0")}`]));
}

export type BlogRow = IncidentRow & { excerpt: string; minutes: number; category: Category; langs: Lang[] };

export function toRows(all: Post[], lang: Lang): BlogRow[] {
  const ids = incidentIds(all);
  return all.map((p) => {
    const v = pick(p, lang);
    const tag = tagOf(p.slug);
    return {
      id: ids.get(p.slug) ?? "",
      date: p.date,
      tag,
      tagLabel: tag === "NOTE" ? categoryLabel[p.category][lang] : tagLabel(tag, lang),
      title: v.title,
      slug: p.slug,
      excerpt: excerpt(v.html, 140),
      minutes: readingTimeMinutes(v.html),
      category: p.category,
      langs: (["en", "ko"] as const).filter((l) => has(p, l)),
    };
  });
}

export function toPostView(all: Post[], slug: string, lang: Lang) {
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return undefined;
  const rows = toRows(all, lang);
  const v = pick(all[i], lang);
  const related = rows.filter((r) => r.slug !== slug && r.category === rows[i].category);
  return {
    ...rows[i],
    post: all[i],
    body: v.html,
    bodyLang: v.bodyLang,
    machineTranslated: v.machineTranslated,
    description: excerpt(v.html),
    newer: rows[i - 1],
    older: rows[i + 1],
    related: [...related.filter((r) => r.tag === rows[i].tag), ...related.filter((r) => r.tag !== rows[i].tag)].slice(0, 3),
  };
}

/** h2·h3에 id를 붙이고 목차를 만들어요 (제목이 2개 이상일 때만). 정리된(sanitized) HTML에만 써요. */
export function withToc(html: string) {
  const toc: { id: string; text: string; level: number }[] = [];
  const out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/gi, (_m, level: string, inner: string) => {
    const id = `s-${toc.length + 1}`;
    toc.push({ id, text: htmlToText(inner), level: Number(level) });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html: out, toc: toc.length >= 2 ? toc : [] };
}

/** 목록 미리보기와 검색 설명에 쓰는 첫 문단 */
export function excerpt(html: string, max = 160) {
  const first = [...html.matchAll(/<p>([\s\S]*?)<\/p>/gi)].map((m) => htmlToText(m[1])).find(Boolean);
  const text = first ?? htmlToText(html);
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
