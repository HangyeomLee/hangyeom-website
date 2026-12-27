import type { Metadata } from "next";
import { BlogBrowser } from "@/components/BlogBrowser";
import { categoryLabel, getAllPosts, toRows } from "@/lib/blog";
import { getLang, t } from "@/lib/i18n";
import { PageTurn } from "@/components/PageTurn";
import { BlogTabs } from "@/components/BlogTabs";

export async function generateMetadata(): Promise<Metadata> {
  const ui = t(await getLang());
  return { title: `${ui.blog.title} ${ui.blog.titleAccent}`, description: ui.blog.intro, alternates: { canonical: "/blog" } };
}

export default async function BlogIndex() {
  const lang = await getLang();
  const b = t(lang).blog;
  const rows = toRows(await getAllPosts(), lang);
  const ko = lang === "ko";
  const topics = [...new Map(rows.filter((r) => r.tag !== "NOTE").map((r) => [r.tag, r.tagLabel ?? r.tag]))].map(([tag, label]) => ({ tag, label }));
  return (
    <PageTurn>
      <main className="wrap" style={{ paddingTop: 64, paddingBottom: 96 }}>
        <div className="split">
          <div style={{ paddingTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="mono signal">{b.label}</span>
            <span className="mono">{b.count(rows.length)}</span>
          </div>
          <div>
            <h1 className="serif ink-in page-title">
              {b.title} <em className="accent">{b.titleAccent}</em>
            </h1>
            <p className="rise-2 page-intro">{b.intro}</p>
            <BlogTabs active="posts" posts={b.tabPosts} books={b.tabBooks} />
          </div>
        </div>
        <BlogBrowser
          rows={rows}
          topics={topics}
          labels={{
            search: ko ? "제목이나 내용으로 찾기" : "Search titles and text",
            all: b.all,
            empty: ko ? "찾는 글이 없어요." : "No posts match.",
            emptyCat: ko ? "아직 이 카테고리에는 글이 없어요." : "Nothing in this category yet.",
            minUnit: ko ? "분" : " min",
            latest: ko ? "최신 글" : "Latest",
            cats: { dev: categoryLabel.dev[lang], books: categoryLabel.books[lang], thoughts: categoryLabel.thoughts[lang] },
            topic: ko ? "주제" : "Topic",
            langs: { en: "EN", ko: "한국어" },
          }}
        />
      </main>
    </PageTurn>
  );
}
