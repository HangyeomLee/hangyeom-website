"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { Idea } from "@/lib/ideas";
import { formatShortDate } from "@/lib/format";
import styles from "./admin.module.css";

/** Quick notes for future posts (글감). Saved to the `ideas` table. */
export function IdeasPanel() {
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [adding, setAdding] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(() => {
    fetch("/api/ideas")
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error ?? "failed to load");
        setIdeas(data);
        setError("");
      })
      .catch((e: Error) => {
        setIdeas([]);
        setError(`${e.message}. If the ideas table is missing, run supabase/migrations/2026_12_bilingual_ideas_analytics.sql.`);
      });
  }, []);

  useEffect(() => load(), [load]);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setAdding(true);
    try {
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, notes }),
      });
      if (res.ok) {
        setTitle("");
        setNotes("");
        load();
      }
    } finally {
      setAdding(false);
    }
  };

  const update = async (id: string, patch: Partial<Pick<Idea, "title" | "notes">>) => {
    setIdeas((list) => list?.map((i) => (i.id === id ? { ...i, ...patch } : i)) ?? null);
    await fetch(`/api/ideas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
  };

  const remove = async (idea: Idea) => {
    if (!window.confirm(`글감 "${idea.title}"을(를) 삭제할까요?`)) return;
    await fetch(`/api/ideas/${idea.id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <form className={styles.ideaForm} onSubmit={add}>
        <input
          className={styles.ideaTitleInput}
          placeholder="글감 한 줄 (예: Stripe 웹훅 재시도로 주문이 두 번 생긴 날)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Idea title"
        />
        <textarea
          className={styles.ideaNotesInput}
          placeholder="메모: 무슨 일이 있었는지, 기억해둘 숫자, 링크, 커밋…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          aria-label="Idea notes"
        />
        <button className={styles.btnPrimary} type="submit" disabled={adding || !title.trim()}>
          {adding ? "저장 중…" : "+ 글감 저장"}
        </button>
      </form>

      {error && <p className={styles.statError}>{error}</p>}
      {ideas === null && <p>Loading…</p>}
      {ideas !== null && ideas.length === 0 && !error && <p className={styles.statEmpty}>아직 글감이 없어요.</p>}

      <div className={styles.ideaList}>
        {ideas?.map((idea) => (
          <div key={idea.id} className={styles.ideaCard}>
            <div className={styles.ideaHead}>
              <button
                type="button"
                className={styles.ideaToggle}
                aria-expanded={openId === idea.id}
                onClick={() => setOpenId(openId === idea.id ? null : idea.id)}
              >
                {idea.title}
              </button>
              <span className={styles.postRowDate}>{formatShortDate(idea.updatedAt)}</span>
            </div>
            {openId === idea.id ? (
              <div className={styles.ideaEdit}>
                <input
                  className={styles.ideaTitleInput}
                  defaultValue={idea.title}
                  onBlur={(e) => e.target.value.trim() && e.target.value !== idea.title && update(idea.id, { title: e.target.value })}
                  aria-label="Edit idea title"
                />
                <textarea
                  className={styles.ideaNotesInput}
                  defaultValue={idea.notes}
                  rows={6}
                  onBlur={(e) => e.target.value !== idea.notes && update(idea.id, { notes: e.target.value })}
                  aria-label="Edit idea notes"
                />
                <span className={styles.ideaHint}>칸 밖을 클릭하면 저장돼요.</span>
              </div>
            ) : (
              idea.notes && <p className={styles.ideaNotes}>{idea.notes.slice(0, 240)}</p>
            )}
            <div className={styles.ideaActions}>
              {idea.postSlug ? (
                <Link href={`/admin/edit/${idea.postSlug}`} className={styles.rowAction}>
                  초안 열기 →
                </Link>
              ) : (
                <Link href={`/admin/new?idea=${idea.id}`} className={styles.rowAction}>
                  이걸로 글쓰기 →
                </Link>
              )}
              <button className={`${styles.rowAction} ${styles.rowActionDanger}`} onClick={() => remove(idea)}>
                삭제
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
