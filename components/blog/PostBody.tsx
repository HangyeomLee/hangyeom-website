"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/post-html";
import styles from "./blog.module.css";

export type PostVersion = {
  lang: "en" | "ko";
  title: string;
  html: string;
  toc: TocItem[];
  date: string;
  readingTime: number;
  machineTranslated: boolean;
};

const LABEL = { en: "EN", ko: "한국어" } as const;
const STORAGE_KEY = "blog-lang";

/**
 * Title, language switch, table of contents and body for one post. Both
 * languages ship in the HTML; only one is shown. The first render always shows
 * the original so server and client markup match, then the reader's saved or
 * browser language takes over.
 */
export function PostBody({ versions, meta }: { versions: PostVersion[]; meta: React.ReactNode }) {
  const [lang, setLang] = useState(versions[0].lang);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const available = versions.map((v) => v.lang);
    const saved = localStorage.getItem(STORAGE_KEY);
    const browser = navigator.language?.toLowerCase().startsWith("ko") ? "ko" : "en";
    const wanted = saved === "en" || saved === "ko" ? saved : browser;
    if (available.includes(wanted)) setLang(wanted);
  }, [versions]);

  const choose = (next: "en" | "ko") => {
    setLang(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href.split("#")[0]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; nothing to do */
    }
  };

  const current = versions.find((v) => v.lang === lang) ?? versions[0];

  return (
    <>
      <header className={styles.postHeader}>
        <h1 className={styles.title} lang={current.lang}>
          {current.title}
        </h1>
        <div className={styles.postMeta}>
          {meta}
          <span>{current.date}</span>
          <span>· {current.readingTime} {current.lang === "ko" ? "분" : "min read"}</span>
        </div>
        <div className={styles.postTools}>
          {versions.length > 1 && (
            <div className={styles.langSwitch} role="group" aria-label="Language">
              {versions.map((v) => (
                <button
                  key={v.lang}
                  type="button"
                  lang={v.lang}
                  className={`${styles.langBtn} ${v.lang === current.lang ? styles.langBtnActive : ""}`}
                  aria-pressed={v.lang === current.lang}
                  onClick={() => choose(v.lang)}
                >
                  {LABEL[v.lang]}
                </button>
              ))}
            </div>
          )}
          <button type="button" className={styles.copyBtn} onClick={copyLink}>
            {copied ? "Copied ✓" : "Copy link"}
          </button>
        </div>
        {current.machineTranslated && (
          <p className={styles.mtNote} lang={current.lang}>
            {current.lang === "ko"
              ? "이 글은 영어 원문을 AI(NVIDIA Nemotron)로 번역했습니다."
              : "Translated from the Korean original with AI (NVIDIA Nemotron)."}
          </p>
        )}
      </header>

      {current.toc.length >= 3 && (
        <nav className={styles.toc} aria-label={current.lang === "ko" ? "목차" : "Contents"}>
          <div className={styles.tocLabel}>{current.lang === "ko" ? "목차" : "Contents"}</div>
          <ol>
            {current.toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? styles.tocSub : undefined}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {versions.map((v) => (
        <div
          key={v.lang}
          lang={v.lang}
          hidden={v.lang !== current.lang}
          className={styles.postContent}
          dangerouslySetInnerHTML={{ __html: v.html }}
        />
      ))}
    </>
  );
}
