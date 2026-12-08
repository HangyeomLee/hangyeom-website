import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getPostBySlug, getPublishedPosts, readingTimeMinutes, type Lang, type PostRow } from "@/lib/posts";
import { addHeadingIds } from "@/lib/post-html";
import { PostBody, type PostVersion } from "@/components/blog/PostBody";
import { sanitizePostHtml } from "@/lib/sanitize";
import styles from "@/components/blog/blog.module.css";
import { formatDate } from "@/lib/format";

export const revalidate = 60;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hangyeom-website.vercel.app";

// Prerender all published posts at build time; unknown slugs render on demand.
// Never fail the build on a Supabase hiccup.
export async function generateStaticParams() {
  try {
    const posts = await getPublishedPosts();
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

type Props = { params: Promise<{ slug: string }> };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  // 404 here (before streaming starts) so missing/draft slugs get a real 404
  // status instead of a streamed 200 with not-found UI.
  if (!post) notFound();
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    // Next merges openGraph shallowly, so repeat the site-level fields here.
    openGraph: {
      type: "article",
      siteName: "Hangyeom Christian Lee",
      locale: post.lang === "ko" ? "ko_KR" : "en_CA",
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt ?? post.createdAt,
      authors: ["Hangyeom Christian Lee"],
      tags: post.tags,
    },
  };
}

function articleJsonLd(post: PostRow) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.createdAt,
    dateModified: post.updatedAt ?? post.createdAt,
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Person", name: "Hangyeom Christian Lee", url: SITE_URL },
    keywords: post.tags.join(", "),
    inLanguage: post.lang,
  };
}

function versionsOf(post: PostRow): PostVersion[] {
  const original = addHeadingIds(sanitizePostHtml(post.content));
  const versions: PostVersion[] = [
    {
      lang: post.lang,
      title: post.title,
      html: original.html,
      toc: original.toc,
      date: formatDate(post.createdAt, post.lang),
      readingTime: readingTimeMinutes(post.content),
      machineTranslated: false,
    },
  ];
  for (const lang of ["en", "ko"] as Lang[]) {
    const t = post.translations[lang];
    if (lang === post.lang || !t?.content) continue;
    // Translations are sanitized when stored and again here.
    const tr = addHeadingIds(sanitizePostHtml(t.content), `${lang}-`);
    versions.push({
      lang,
      title: t.title || post.title,
      html: tr.html,
      toc: tr.toc,
      date: formatDate(post.createdAt, lang),
      readingTime: readingTimeMinutes(t.content),
      machineTranslated: t.model !== "original",
    });
  }
  return versions;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [categories, all] = await Promise.all([
    getCategories().catch(() => []),
    getPublishedPosts().catch(() => []),
  ]);
  const category = post.categoryId
    ? categories.find((c) => c.id === post.categoryId)
    : null;

  // Lists are newest first: the previous entry is the newer post.
  const index = all.findIndex((p) => p.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : null;
  const older = index >= 0 && index < all.length - 1 ? all[index + 1] : null;

  return (
    <article className={styles.wrap}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post)).replace(/</g, "\\u003c") }}
      />
      <Link href="/blog" className={styles.backLink}>
        ← All posts
      </Link>

      <PostBody
        versions={versionsOf(post)}
        meta={
          <>
            {category && (
              <span
                className={styles.categoryBadge}
                style={{
                  background: `${category.color ?? "#7C3AED"}18`,
                  color: category.color ?? "#7C3AED",
                }}
              >
                {category.name}
              </span>
            )}
            {post.tags?.length > 0 && (
              <span className={styles.tags}>
                {post.tags.map((tag) => (
                  <span key={tag} className={styles.tagChip}>
                    #{tag}
                  </span>
                ))}
              </span>
            )}
          </>
        }
      />

      {(newer || older) && (
        <nav className={styles.postNav} aria-label="More posts">
          {older ? (
            <Link href={`/blog/${older.slug}`} className={styles.postNavLink}>
              <span className={styles.postNavLabel}>← Older</span>
              <span className={styles.postNavTitle}>{older.title}</span>
            </Link>
          ) : <span />}
          {newer && (
            <Link href={`/blog/${newer.slug}`} className={`${styles.postNavLink} ${styles.postNavNext}`}>
              <span className={styles.postNavLabel}>Newer →</span>
              <span className={styles.postNavTitle}>{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
