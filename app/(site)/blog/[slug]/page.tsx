import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/PostBody";
import { categoryLabel, getAllPosts, toPostView, withToc } from "@/lib/blog";
import { PostTools } from "@/components/PostTools";
import { TopicArt } from "@/components/TopicArt";
import { site, siteUrl } from "@/lib/content";
import { getLang, t } from "@/lib/i18n";
import { PageTurn } from "@/components/PageTurn";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = toPostView(await getAllPosts(), slug, await getLang());
  if (!p) notFound();
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.description, publishedTime: p.post.publishedAt, modifiedTime: p.post.updatedAt, authors: [site.name], tags: p.post.tags, locale: p.bodyLang === "ko" ? "ko_KR" : "en_CA", url: `/blog/${p.slug}` },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lang = await getLang();
  const b = t(lang).blog;
  const p = toPostView(await getAllPosts(), slug, lang);
  if (!p) notFound();
  const ko = lang === "ko";
  const { html, toc } = withToc(p.body);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.post.publishedAt,
    dateModified: p.post.updatedAt,
    url: `${siteUrl}/blog/${p.slug}`,
    mainEntityOfPage: `${siteUrl}/blog/${p.slug}`,
    author: { "@type": "Person", name: site.name, url: siteUrl },
    keywords: p.post.tags.join(", "),
    inLanguage: p.bodyLang,
  };

  return (
    <PageTurn>
      <div className="read-progress" aria-hidden="true" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main className="wrap post" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <Link href="/blog" transitionTypes={["nav-back"]} style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontSize: 15 }}>
          {b.back}
        </Link>
        <div className="split-3" style={{ marginTop: 28, gap: "16px 40px" }}>
          <aside className="post-meta">
            {p.id && (
              <div>
                <span className="mono" style={{ fontSize: 11 }}>{b.incident}</span>
                <div className="mono signal" style={{ fontSize: 15, viewTransitionName: `inc-${p.slug}` }}>{p.id}</div>
              </div>
            )}
            <div>
              <span className="mono" style={{ fontSize: 11 }}>{b.filed}</span>
              <div>{p.date}</div>
            </div>
            <div>
              <span className="mono" style={{ fontSize: 11 }}>{b.area}</span>
              <div>{p.tagLabel}</div>
            </div>
            <div>
              <span className="mono" style={{ fontSize: 11 }}>{b.readingTime}</span>
              <div>{b.minutes(p.minutes)}</div>
            </div>
            <div>
              <span className="mono" style={{ fontSize: 11 }}>{ko ? "카테고리" : "Category"}</span>
              <div>{categoryLabel[p.category][lang]}</div>
            </div>
            <div>
              <span className="mono" style={{ fontSize: 11 }}>{ko ? "언어" : "Languages"}</span>
              <div>{p.langs.map((l) => (l === "ko" ? "한국어" : "English")).join(" · ")}</div>
            </div>
            <PostTools copyLabel={ko ? "링크 복사" : "Copy link"} copiedLabel={ko ? "복사됨" : "Copied"} codeLabel={ko ? "복사" : "Copy"} />
            {toc.length > 0 && (
              <nav className="post-toc" aria-label={ko ? "목차" : "Contents"}>
                <span className="mono" style={{ fontSize: 11 }}>{ko ? "목차" : "Contents"}</span>
                {toc.map((h) => <a key={h.id} href={`#${h.id}`} className={h.level === 3 ? "sub" : undefined}>{h.text}</a>)}
              </nav>
            )}
          </aside>
          <div style={{ maxWidth: 720 }}>
            <h1 className="ink-in" style={{ viewTransitionName: `post-${p.slug}` }}>{p.title}</h1>
            <div className="post-hero"><TopicArt tag={p.tag} seed={p.slug} /></div>
            {p.bodyLang !== lang && <p className="lang-note mono">{b.onlyIn(b.langName[p.bodyLang])}</p>}
            {p.machineTranslated && (
              <p className="lang-note mono">{p.bodyLang === "ko" ? "이 글은 원문을 AI(NVIDIA Nemotron)로 번역했어요." : "Translated from the Korean original with AI (NVIDIA Nemotron)."}</p>
            )}
            <PostBody html={html} lang={p.bodyLang} />
            {p.related.length > 0 && <section className="related" aria-label={ko ? "관련 글" : "Related posts"}>
              <span className="mono" style={{ fontSize: 11 }}>{ko ? "관련 글" : "Related posts"}</span>
              <ul>
                {p.related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/blog/${r.slug}`}>
                      <b>{r.title}</b>
                      <span className="mono">{r.tagLabel} · {r.date}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>}
            <nav aria-label={lang === "ko" ? "다른 글" : "More posts"} className="prev-next">
              {p.older ? (
                <Link href={`/blog/${p.older.slug}`}>
                  <span className="mono" style={{ fontSize: 11 }}>{b.prev}</span>
                  <b>{p.older.title}</b>
                </Link>
              ) : (
                <span />
              )}
              {p.newer ? (
                <Link href={`/blog/${p.newer.slug}`} transitionTypes={["nav-back"]} style={{ textAlign: "right" }}>
                  <span className="mono" style={{ fontSize: 11 }}>{b.next}</span>
                  <b>{p.newer.title}</b>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </div>
        </div>
      </main>
    </PageTurn>
  );
}
