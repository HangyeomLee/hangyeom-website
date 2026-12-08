"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CategoryManager } from "./CategoryManager";
import { IdeasPanel } from "./IdeasPanel";
import styles from "./admin.module.css";
import { formatShortDate } from "@/lib/format";

type PostRow = {
  slug: string;
  title: string;
  published: boolean;
  createdAt: string;
  updatedAt: string | null;
  languages?: string[];
  translationStatus?: string | null;
};

const TRANSLATION_LABEL: Record<string, string> = {
  pending: "번역 중",
  error: "번역 실패",
};

export function AdminDashboard() {
  const router = useRouter();
  const [posts, setPosts] = useState<PostRow[] | null>(null);
  const [showCategories, setShowCategories] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [tab, setTab] = useState<"posts" | "ideas">("posts");

  const load = useCallback(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPosts([]));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (slug: string, title: string) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(slug);
    try {
      const res = await fetch(`/api/posts/${slug}`, { method: "DELETE" });
      if (res.ok) load();
    } finally {
      setDeleting(null);
    }
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <div className={styles.adminWrap}>
      <CategoryManager
        open={showCategories}
        onClose={() => setShowCategories(false)}
        onChange={() => {}}
      />

      <div className={styles.adminHeader}>
        <div className={styles.adminTabs} role="tablist">
          <button
            role="tab"
            aria-selected={tab === "posts"}
            className={`${styles.adminTab} ${tab === "posts" ? styles.adminTabActive : ""}`}
            onClick={() => setTab("posts")}
          >
            Posts
          </button>
          <button
            role="tab"
            aria-selected={tab === "ideas"}
            className={`${styles.adminTab} ${tab === "ideas" ? styles.adminTabActive : ""}`}
            onClick={() => setTab("ideas")}
          >
            글감
          </button>
        </div>
        <div className={styles.adminActions}>
          <Link href="/admin/analytics" className={styles.btnSecondary}>
            Analytics
          </Link>
          <Link href="/admin/new" className={styles.btnPrimary}>
            + New Post
          </Link>
          <button className={styles.btnSecondary} onClick={() => setShowCategories(true)}>
            Categories
          </button>
          <button className={styles.btnSecondary} onClick={logout}>
            Log out
          </button>
        </div>
      </div>

      {tab === "ideas" && <IdeasPanel />}
      {tab === "posts" && posts === null && <p>Loading…</p>}
      {tab === "posts" && posts !== null && posts.length === 0 && <p>No posts yet.</p>}
      {tab === "posts" && posts !== null && posts.length > 0 && (
        <div className={styles.postTable}>
          {posts.map((post) => (
            <div key={post.slug} className={styles.postRow}>
              <span
                className={`${styles.statusBadge} ${post.published ? styles.statusPublished : styles.statusDraft}`}
              >
                {post.published ? "Published" : "Draft"}
              </span>
              <span className={styles.postRowTitle}>
                {post.title || "(untitled)"}
                {post.translationStatus && TRANSLATION_LABEL[post.translationStatus] && (
                  <span className={styles.translationFlag}>{TRANSLATION_LABEL[post.translationStatus]}</span>
                )}
                {(post.languages?.length ?? 0) > 1 && <span className={styles.translationOk}>EN·한</span>}
              </span>
              <span className={styles.postRowDate}>
                {formatShortDate(post.createdAt)}
              </span>
              {post.published && (
                <Link href={`/blog/${post.slug}`} className={styles.rowAction}>
                  View
                </Link>
              )}
              <Link href={`/admin/edit/${post.slug}`} className={styles.rowAction}>
                Edit
              </Link>
              <button
                className={`${styles.rowAction} ${styles.rowActionDanger}`}
                onClick={() => remove(post.slug, post.title)}
                disabled={deleting === post.slug}
              >
                {deleting === post.slug ? "Deleting…" : "Delete"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
