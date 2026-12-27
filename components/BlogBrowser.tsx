"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { BlogRow, Category } from "@/lib/blog";
import { TopicArt } from "@/components/TopicArt";

// 블로그 목록: 검색, 카테고리, 주제 태그. 거르지 않았을 때는 최신 글 하나를 크게 보여 줘요.
type Labels = {
  search: string; all: string; empty: string; emptyCat: string; minUnit: string; latest: string;
  cats: Record<Category, string>; topic: string; langs: Record<string, string>;
};

export function BlogBrowser({ rows, labels, topics }: { rows: BlogRow[]; labels: Labels; topics: { tag: string; label: string }[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");
  const [tag, setTag] = useState<string>("ALL");
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length, dev: 0, books: 0, thoughts: 0 };
    rows.forEach((r) => (c[r.category] += 1));
    return c;
  }, [rows]);
  const needle = q.trim().toLowerCase();
  const shown = rows.filter((r) => (cat === "all" || r.category === cat) && (tag === "ALL" || r.tag === tag) && (!needle || `${r.title} ${r.excerpt} ${r.tagLabel ?? r.tag}`.toLowerCase().includes(needle)));
  const filtering = !!needle || cat !== "all" || tag !== "ALL";
  const feats = shown.slice(0, 3);
  const list = shown;
  const Meta = ({ r }: { r: BlogRow }) => (
    <span className="bb-meta mono">
      <span>{r.date}</span>
      <span>{r.minutes}{labels.minUnit}</span>
      <span>{r.tagLabel ?? r.tag}</span>
      <span className="bb-langs">{r.langs.map((l) => labels.langs[l]).join(" · ")}</span>
    </span>
  );
  return (
    <div className="bb">
      <div className="bb-tools">
        <div role="group" aria-label="Category" className="bb-cats">
          {(["all", "dev", "books", "thoughts"] as const).map((c) => (
            <button key={c} type="button" data-cat={c} aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c === "all" ? labels.all : labels.cats[c]} <small>{counts[c]}</small>
            </button>
          ))}
        </div>
        <label className="bb-search">
          <span className="sr-only">{labels.search}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={labels.search} />
        </label>
      </div>
      <div role="group" aria-label={labels.topic} className="bb-tags">
        {[{ tag: "ALL", label: labels.all }, ...topics].map((t) => (
          <button key={t.tag} type="button" data-tag={t.tag} aria-pressed={tag === t.tag} onClick={() => setTag(t.tag)}>{t.label}</button>
        ))}
      </div>

      {!filtering && feats.length > 0 && (
        <div className="bb-feats">
          {feats.map((f, i) => (
            <Link key={f.slug} href={`/blog/${f.slug}`} className={`bb-feat${i === 0 ? " main" : ""}`}>
              <span className="bb-thumb"><TopicArt tag={f.tag} seed={f.slug} /></span>
              <span className="bb-kicker mono">{i === 0 ? `${labels.latest} · ` : ""}{labels.cats[f.category]}</span>
              <span className="bb-feat-title" style={{ viewTransitionName: `post-${f.slug}` }}>{f.title}</span>
              <span className="bb-feat-ex">{f.excerpt}</span>
              <Meta r={f} />
            </Link>
          ))}
        </div>
      )}

      <p className="bb-empty" data-empty-js hidden>{labels.empty}</p>
      {shown.length === 0 ? (
        <p className="bb-empty" data-empty>{cat !== "all" && counts[cat] === 0 ? labels.emptyCat : labels.empty}</p>
      ) : (
        <ul className="bb-list">
          {list.map((r, i) => (
            <li key={r.slug} className={!filtering && i < 3 ? "bb-dup" : undefined} data-cat={r.category} data-tag={r.tag} data-text={`${r.title} ${r.excerpt} ${r.tagLabel ?? r.tag}`.toLowerCase()}>
              <Link href={`/blog/${r.slug}`} className="bb-row">
                <span className="bb-row-text">
                <span className="bb-title" style={!filtering && i < 3 ? undefined : { viewTransitionName: `post-${r.slug}` }}>{r.title}</span>
                <span className="bb-ex">{r.excerpt}</span>
                <Meta r={r} />
                </span>
                <span className="bb-mini"><TopicArt tag={r.tag} seed={r.slug} /></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
