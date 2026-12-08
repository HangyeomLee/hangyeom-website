import { describe, expect, it, vi } from "vitest";
import { slugify, cleanCustomSlug } from "@/lib/slug";
import { searchItems } from "@/lib/search";
import { addHeadingIds } from "@/lib/post-html";
import { formatDate } from "@/lib/format";
import { cleanPath, deviceOf, isBot, referrerHost, visitorHash } from "@/lib/analytics";
import { buildReport } from "@/lib/analytics-report";
import { ideaInput } from "@/lib/ideas";
import { htmlToText, readingTimeMinutes, normalizeForList, type PostDbRow } from "@/lib/posts";

vi.mock("next/cache", () => ({ revalidatePath: () => {} }));

describe("slugify", () => {
  it("keeps English titles readable", () => {
    expect(slugify("The Checkout Button That Charged Twice", "x1")).toBe("the-checkout-button-that-charged-twice-x1");
  });
  it("falls back to post-<id> for Korean titles instead of '--1-'", () => {
    expect(slugify("고독함과 외로움(싯다르타 1)", "x1")).toBe("post-x1");
  });
  it("keeps the Latin part of a mixed title", () => {
    expect(slugify("E-commerce [ep. 2 문제 탐색]", "x1")).toBe("e-commerce-ep-2-x1");
  });
  it("validates custom slugs", () => {
    expect(cleanCustomSlug(" On-Writing ")).toBe("on-writing");
    expect(cleanCustomSlug("bad slug!")).toBeNull();
    expect(cleanCustomSlug("-lead")).toBeNull();
  });
});

describe("searchItems", () => {
  const items = [
    { label: "mask12.com", meta: "Live storefront", href: "/projects/mask12", text: "Next.js Stripe Shippo" },
    { label: "The Double-Billing Mystery", meta: "Post", href: "/blog/x", text: "Shippo label retried, 이중 청구" },
    { label: "Resume", meta: "", href: "/resume" },
  ];
  it("finds body text, which the old palette could not", () => {
    expect(searchItems(items, "stripe").map((h) => h.href)).toEqual(["/projects/mask12"]);
  });
  it("searches Korean text", () => {
    expect(searchItems(items, "청구")[0].href).toBe("/blog/x");
  });
  it("ranks title matches first and needs every word", () => {
    const hits = searchItems(items, "shippo");
    expect(hits).toHaveLength(2);
    expect(searchItems(items, "shippo resume")).toHaveLength(0);
    expect(searchItems(items, "resume")[0].label).toBe("Resume");
  });
  it("adds a snippet for body hits", () => {
    expect(searchItems(items, "stripe")[0].snippet).toContain("Stripe");
  });
});

describe("addHeadingIds", () => {
  it("adds ids, anchors and a toc for h2/h3", () => {
    const { html, toc } = addHeadingIds("<h2>Two bugs</h2><p>x</p><h3>The fix</h3><h2>Two bugs</h2>");
    expect(toc.map((t) => t.id)).toEqual(["two-bugs", "the-fix", "two-bugs-2"]);
    expect(html).toContain('<h2 id="two-bugs">Two bugs<a class="heading-anchor" href="#two-bugs"');
  });
  it("prefixes translated versions so ids never collide", () => {
    expect(addHeadingIds("<h2>남은 것</h2>", "ko-").toc[0].id).toBe("ko-남은-것");
  });
});

describe("formatDate", () => {
  it("formats in UTC so server and browser agree (hydration #418)", () => {
    expect(formatDate("2026-11-23T02:00:00Z")).toBe("November 23, 2026");
    expect(formatDate("2026-11-23T02:00:00Z", "ko")).toBe("2026년 11월 23일");
  });
});

describe("analytics helpers", () => {
  it("drops bots and headless browsers", () => {
    expect(isBot("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(true);
    expect(isBot("Mozilla/5.0 HeadlessChrome/120")).toBe(true);
    expect(isBot("Mozilla/5.0 (Macintosh) Safari/605")).toBe(false);
  });
  it("classifies devices", () => {
    expect(deviceOf("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Mobile")).toBe("mobile");
    expect(deviceOf("Mozilla/5.0 (iPad; CPU OS 17_0)")).toBe("tablet");
    expect(deviceOf("Mozilla/5.0 (Windows NT 10.0)")).toBe("desktop");
  });
  it("hash is stable within a day and changes the next day", () => {
    const d1 = new Date("2026-12-08T10:00:00Z");
    const d1b = new Date("2026-12-08T23:00:00Z");
    const d2 = new Date("2026-12-09T01:00:00Z");
    expect(visitorHash("1.2.3.4", "ua", "s", d1)).toBe(visitorHash("1.2.3.4", "ua", "s", d1b));
    expect(visitorHash("1.2.3.4", "ua", "s", d1)).not.toBe(visitorHash("1.2.3.4", "ua", "s", d2));
    expect(visitorHash("1.2.3.4", "ua", "s", d1)).not.toContain("1.2.3.4");
  });
  it("only records same-site public paths", () => {
    expect(cleanPath("/blog/x?utm=1#a")).toBe("/blog/x");
    expect(cleanPath("/admin")).toBeNull();
    expect(cleanPath("//evil.com")).toBeNull();
    expect(cleanPath("https://evil.com")).toBeNull();
  });
  it("keeps external referrer hosts only", () => {
    expect(referrerHost("https://www.linkedin.com/feed", "hangyeom.vercel.app")).toBe("linkedin.com");
    expect(referrerHost("https://hangyeom.vercel.app/blog", "hangyeom.vercel.app")).toBeNull();
    expect(referrerHost("not a url", null)).toBeNull();
  });
});

describe("buildReport", () => {
  const now = new Date("2026-12-08T12:00:00Z");
  const row = (path: string, hash: string, day: string, ref: string | null = null) => ({
    path, visitor_hash: hash, created_at: `${day}T10:00:00Z`, referrer_host: ref, country: "CA", device: "desktop",
  });
  it("fills every day and counts visitors per day", () => {
    const r = buildReport(
      [row("/", "a", "2026-12-08"), row("/blog", "a", "2026-12-08", "linkedin.com"), row("/", "b", "2026-12-07")],
      3,
      now,
    );
    expect(r.days.map((d) => [d.date, d.views, d.visitors])).toEqual([
      ["2026-12-06", 0, 0],
      ["2026-12-07", 1, 1],
      ["2026-12-08", 2, 1],
    ]);
    expect(r.totals).toEqual({ views: 3, visitors: 2 });
    expect(r.pages[0]).toEqual({ key: "/", views: 2, visitors: 2 });
    expect(r.referrers.map((x) => x.key)).toEqual(["(direct)", "linkedin.com"]);
  });
});

describe("ideaInput", () => {
  it("requires a title on create", () => {
    expect(ideaInput({ notes: "x" }).ok).toBe(false);
    expect(ideaInput({ title: " Stripe idea ", notes: "n" })).toEqual({ ok: true, value: { title: "Stripe idea", notes: "n" } });
  });
  it("allows partial updates and linking to a post", () => {
    expect(ideaInput({ postSlug: "abc" }, true)).toEqual({ ok: true, value: { post_slug: "abc" } });
    expect(ideaInput({ tags: [1] }, true).ok).toBe(false);
  });
});

describe("bilingual post helpers", () => {
  it("counts Korean reading time by syllable", () => {
    expect(readingTimeMinutes(`<p>${"가".repeat(1000)}</p>`)).toBe(2);
  });
  it("turns html into plain text", () => {
    expect(htmlToText("<p>A &amp; B</p><p>C</p>")).toBe("A & B C");
  });
  it("lists available languages, original first", () => {
    const row: PostDbRow = {
      id: "1", slug: "s", title: "Title", content: "<p>x</p>", excerpt: "", tags: [], published: true,
      created_at: "2026-01-01", updated_at: null, category_id: null, lang: "en",
      translations: { ko: { title: "제목", content: "<p>엑스</p>", excerpt: "", model: "m", translatedAt: "t" } },
    };
    const item = normalizeForList(row);
    expect(item.languages).toEqual(["en", "ko"]);
    expect(item.titles).toEqual({ en: "Title", ko: "제목" });
    expect(normalizeForList({ ...row, lang: undefined, translations: undefined }).languages).toEqual(["en"]);
  });
});
