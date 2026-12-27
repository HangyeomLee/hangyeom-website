import { describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn }));
vi.mock("next/headers", () => ({ cookies: vi.fn() }));

import { categoryOf, splitBilingual, toPost, toPostView, toRows, withToc } from "@/lib/blog";
import type { PostDbRow } from "@/lib/posts";

const row = (over: Partial<PostDbRow>): PostDbRow => ({
  id: "1", slug: "a-post", title: "A post", content: "<p>Hello there.</p>", excerpt: "", tags: [], published: true,
  created_at: "2026-06-24T10:00:00Z", updated_at: null, category_id: null, ...over,
});

describe("splitBilingual", () => {
  it("splits English and Korean halves", () => {
    expect(splitBilingual("<p>Hi</p><hr><p>안녕</p>")).toEqual({ en: "<p>Hi</p>", ko: "<p>안녕</p>" });
  });
  it("skips a decorative rule before the language break", () => {
    expect(splitBilingual("<p>Hi</p><hr/><p>More</p><hr><h2>안녕</h2><p>글</p>")?.en).toBe("<p>Hi</p><hr/><p>More</p>");
  });
  it("ignores blank editor paragraphs after the rule", () => {
    expect(splitBilingual("<p>Hi</p><hr><p><br></p><p>안녕</p>")?.ko).toContain("안녕");
  });
  it("leaves single-language posts alone", () => {
    expect(splitBilingual("<p>Hi</p><hr><p>More</p>")).toBeNull();
    expect(splitBilingual("<p>안녕</p><hr><p>또 안녕</p>")).toBeNull();
  });
});

describe("toPost", () => {
  it("reads rows from before the bilingual migration", () => {
    const p = toPost(row({ content: "<p>Hi</p><hr><p>안녕</p>" }), "develop");
    expect(p.versions.en?.html).toBe("<p>Hi</p>");
    expect(p.versions.ko?.html).toBe("<p>안녕</p>");
    expect(toPost(row({ title: "글을 적는다는 것", content: "<p>글</p>" }), null).lang).toBe("ko");
  });
  it("reads migrated rows and marks machine translations", () => {
    const t = { title: "글", content: "<p>안녕</p>", excerpt: "", translatedAt: "" };
    const mt = toPost(row({ lang: "en", translations: { ko: { ...t, model: "nemotron" } } }), "develop");
    expect(mt.versions.ko).toMatchObject({ title: "글", machineTranslated: true });
    const own = toPost(row({ lang: "en", translations: { ko: { ...t, model: "original" } } }), "develop");
    expect(own.versions.ko?.machineTranslated).toBe(false);
  });
  it("offers a paragraph-by-paragraph bilingual post in both languages", () => {
    const p = toPost(row({ content: `<p>${"가".repeat(120)}</p><p>${"word ".repeat(120)}</p>` }), null);
    expect(p.versions.ko?.html).toBe(p.versions.en?.html);
  });
  it("sanitizes stored HTML", () => {
    expect(toPost(row({ content: '<p onclick="x()">a</p><script>x()</script>' }), null).versions.en?.html).toBe("<p>a</p>");
  });
});

describe("rows and post view", () => {
  const all = [
    toPost(row({ slug: "essay", title: "생각", content: "<p>글</p>" }), "life-thoughts"),
    toPost(row({ slug: "second" }), "develop"),
    toPost(row({ slug: "first" }), "develop"),
  ];
  it("numbers only dev posts as incidents", () => {
    expect(toRows(all, "en").map((r) => r.id)).toEqual(["", "INC-002", "INC-001"]);
  });
  it("falls back to the language a post has, and links neighbours", () => {
    const v = toPostView(all, "second", "ko")!;
    expect(v.bodyLang).toBe("en");
    expect([v.newer?.slug, v.older?.slug]).toEqual(["essay", "first"]);
    expect(v.related.map((r) => r.slug)).toEqual(["first"]);
    expect(toPostView(all, "nope", "en")).toBeUndefined();
  });
});

describe("helpers", () => {
  it("maps admin categories to the three site categories", () => {
    expect(categoryOf("develop", "en")).toBe("dev");
    expect(categoryOf("life-thoughts", "ko")).toBe("thoughts");
    expect(categoryOf("books", "ko")).toBe("books");
    expect(categoryOf(null, "ko")).toBe("thoughts");
  });
  it("adds a table of contents from two headings", () => {
    expect(withToc("<h2>A</h2><h3>B</h3>").toc.map((x) => x.id)).toEqual(["s-1", "s-2"]);
    expect(withToc("<h2>A</h2>").toc).toEqual([]);
  });
});
