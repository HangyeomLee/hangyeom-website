"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchItems, type SearchItem } from "@/lib/search";
import styles from "./palette.module.css";

// Shown instantly, before the full index (projects, experience, post bodies) loads.
const QUICK: SearchItem[] = [
  { label: "Home", meta: "", href: "/" },
  { label: "Projects", meta: "Section", href: "/#projects" },
  { label: "Writing", meta: "Section", href: "/#writing" },
  { label: "Experience", meta: "Section", href: "/#experience" },
  { label: "Blog", meta: "", href: "/blog" },
  { label: "Resume", meta: "", href: "/resume" },
  { label: "Contact", meta: "Section", href: "/#contact" },
];

let indexPromise: Promise<SearchItem[]> | null = null;
function loadIndex() {
  indexPromise ??= fetch("/api/search")
    .then((r) => (r.ok ? r.json() : QUICK))
    .catch(() => {
      indexPromise = null;
      return QUICK;
    });
  return indexPromise;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [items, setItems] = useState<SearchItem[]>(QUICK);
  const inputRef = useRef<HTMLInputElement>(null);

  const openPalette = useCallback(() => {
    setQuery("");
    setSelected(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            setQuery("");
            setSelected(0);
          }
          return !o;
        });
      }
    };
    const onOpenEvent = () => openPalette();

    window.addEventListener("keydown", onKey);
    window.addEventListener("open-cmdk", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-cmdk", onOpenEvent);
    };
  }, [openPalette]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 30);
    loadIndex().then(setItems);
  }, [open]);

  const results = useMemo(() => searchItems(items, query), [items, query]);

  const navigate = (item: SearchItem) => {
    setOpen(false);
    if (item.external) {
      window.open(item.href, "_blank", "noreferrer");
      return;
    }
    router.push(item.href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      return setSelected((s) => Math.min(s + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      return setSelected((s) => Math.max(s - 1, 0));
    }
    if (e.key === "Enter" && results[selected]) navigate(results[selected]);
  };

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={() => setOpen(false)}>
      <div className={styles.box} role="dialog" aria-modal="true" aria-label="Search the site" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className={styles.input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search projects, posts, tools…"
          aria-label="Search projects, posts and tools"
        />

        <div className={styles.items}>
          {results.length === 0 && (
            <div className={styles.empty}>No results for &ldquo;{query}&rdquo;</div>
          )}
          {results.map((item, i) => (
            <button
              key={`${item.href}-${item.label}`}
              className={`${styles.item} ${i === selected ? styles.itemSelected : ""}`}
              onClick={() => navigate(item)}
              onMouseEnter={() => setSelected(i)}
            >
              <span className={styles.itemMain}>
                <span>{item.label}</span>
                {item.snippet && <span className={styles.itemSnippet}>{item.snippet}</span>}
              </span>
              {item.meta && <span className={styles.itemMeta}>{item.meta}</span>}
            </button>
          ))}
        </div>

        <div className={styles.footer}>
          <span>
            <kbd className={styles.kbd}>↑↓</kbd> navigate
          </span>
          <span>
            <kbd className={styles.kbd}>↵</kbd> open
          </span>
          <span>
            <kbd className={styles.kbd}>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
