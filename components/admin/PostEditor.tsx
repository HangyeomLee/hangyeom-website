"use client";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  useEditor,
  EditorContent,
  NodeViewWrapper,
  ReactNodeViewRenderer,
} from "@tiptap/react";
import type { NodeViewProps, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Image as TiptapImage } from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import "react-image-crop/dist/ReactCrop.css";
import ReactCrop, { type Crop, type PixelCrop } from "react-image-crop";
import { useRouter } from "next/navigation";
import { CategoryManager, type Category } from "./CategoryManager";
import styles from "./admin.module.css";

type Post = {
  id: string;
  slug: string;
  title: string;
  content: string;
  tags: string[];
  published: boolean;
  categoryId: string | null;
  updatedAt: string | null;
  createdAt: string;
  lang?: "en" | "ko";
  translations?: Record<string, { title: string; model: string; translatedAt: string } | undefined>;
  translationStatus?: string | null;
  translationError?: string | null;
};

type Props = {
  slug?: string;
  /** Start a new post from this idea (글감). */
  ideaId?: string;
};

type Backup = {
  title: string;
  content: string;
  tags: string[];
  categoryId: string | null;
  savedAt: number;
};

const AUTOSAVE_MS = 20_000;
const backupKey = (slug?: string | null) => `post-backup:${slug ?? "new"}`;

function readBackup(key: string): Backup | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Backup) : null;
  } catch {
    return null;
  }
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Plain-text idea notes as editor paragraphs. */
function notesToHtml(notes: string) {
  return notes
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

const SIZE_PRESETS = [
  { label: "원본", value: "" },
  { label: "25%", value: "25%" },
  { label: "50%", value: "50%" },
  { label: "75%", value: "75%" },
  { label: "100%", value: "100%" },
];

// ─── Image Node View ─────────────────────────────────────────────

function ImageNodeView({ node, updateAttributes, selected }: NodeViewProps) {
  const [showControls, setShowControls] = useState(false);
  const [cropMode, setCropMode] = useState(false);
  const [crop, setCrop] = useState<Crop>({ unit: "%", width: 90, x: 5, y: 5, height: 90 });
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null);
  const [applying, setApplying] = useState(false);
  const [cropError, setCropError] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const cropImgRef = useRef<HTMLImageElement>(null);
  const { src, alt, width } = node.attrs;

  useEffect(() => {
    if (!showControls) return;
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setShowControls(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showControls]);

  const applyCrop = async () => {
    if (!cropImgRef.current || !completedCrop?.width || !completedCrop?.height) return;
    setApplying(true);
    setCropError("");
    const img = cropImgRef.current;
    const scaleX = img.naturalWidth / img.width;
    const scaleY = img.naturalHeight / img.height;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(completedCrop.width * scaleX);
    canvas.height = Math.round(completedCrop.height * scaleY);
    const ctx = canvas.getContext("2d");
    if (!ctx) { setApplying(false); return; }
    try {
      ctx.drawImage(
        img,
        completedCrop.x * scaleX,
        completedCrop.y * scaleY,
        completedCrop.width * scaleX,
        completedCrop.height * scaleY,
        0, 0,
        canvas.width, canvas.height
      );
    } catch {
      setCropError("이미지를 자를 수 없습니다. (CORS 제한 — Supabase에 업로드된 이미지만 자르기 가능)");
      setApplying(false);
      return;
    }
    canvas.toBlob(async (blob) => {
      if (!blob) { setApplying(false); return; }
      const fd = new FormData();
      fd.append("file", new File([blob], "crop.png", { type: "image/png" }));
      try {
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (data.url) updateAttributes({ src: data.url });
        setCropMode(false);
      } catch {
        setCropError("업로드 실패");
      } finally {
        setApplying(false);
      }
    }, "image/png");
  };

  return (
    <NodeViewWrapper>
      <div
        ref={wrapRef}
        style={{ display: "inline-block", position: "relative", maxWidth: "100%", userSelect: "none" }}
        data-drag-handle
      >
        {/* Editor node renders arbitrary user-sized images; next/image doesn't fit here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt ?? ""}
          style={{
            width: width || undefined,
            maxWidth: "100%",
            display: "block",
            cursor: "pointer",
            borderRadius: 4,
            outline: (showControls || selected) ? "2px solid var(--accent)" : "none",
            outlineOffset: 2,
          }}
          onClick={() => setShowControls((p) => !p)}
          draggable={false}
        />
        {!alt && <span className={styles.altMissing}>설명 없음</span>}

        {showControls && (
          <div className={styles.imgControls}>
            <span className={styles.imgControlsLabel}>크기</span>
            {SIZE_PRESETS.map((s) => (
              <button
                key={s.label}
                className={`${styles.imgControlBtn} ${(width ?? "") === s.value ? styles.imgControlBtnActive : ""}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => { e.stopPropagation(); updateAttributes({ width: s.value || null }); }}
              >
                {s.label}
              </button>
            ))}
            <span className={styles.imgControlSep} />
            <button
              className={styles.imgControlBtn}
              title="스크린리더와 검색엔진이 읽는 이미지 설명"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                const next = window.prompt("이미지 설명 (alt 텍스트)", alt ?? "");
                if (next !== null) updateAttributes({ alt: next.trim() });
              }}
            >
              {alt ? "✎ 설명" : "+ 설명"}
            </button>
            <span className={styles.imgControlSep} />
            <button
              className={styles.imgControlBtn}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                setCropMode(true);
                setShowControls(false);
                setCompletedCrop(null);
                setCropError("");
              }}
            >
              ✂ 자르기
            </button>
          </div>
        )}
      </div>

      {cropMode &&
        typeof document !== "undefined" &&
        createPortal(
          <div className={styles.cropModalOverlay} onClick={() => setCropMode(false)}>
            <div className={styles.cropModal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.cropModalHeader}>
                <span className={styles.imgModalTitle}>이미지 자르기</span>
                <button className={styles.imgModalClose} onClick={() => setCropMode(false)}>×</button>
              </div>
              <div className={styles.cropModalBody}>
                <ReactCrop
                  crop={crop}
                  onChange={(c) => setCrop(c)}
                  onComplete={(c) => setCompletedCrop(c)}
                >
                  {/* ReactCrop needs a plain <img> ref to measure the source. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={cropImgRef}
                    src={src}
                    alt=""
                    crossOrigin="anonymous"
                    style={{ maxWidth: "100%", maxHeight: "60vh", display: "block" }}
                  />
                </ReactCrop>
                {cropError && <p className={styles.imgModalError}>{cropError}</p>}
              </div>
              <div className={styles.cropModalFooter}>
                <button className={styles.btnSecondary} onClick={() => setCropMode(false)}>취소</button>
                <button
                  className={styles.btnPrimary}
                  onClick={applyCrop}
                  disabled={applying || !completedCrop?.width}
                >
                  {applying ? "처리 중…" : "자르기 적용"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </NodeViewWrapper>
  );
}

// ─── Custom Image Extension ────────────────────────────────────────

const CustomImage = TiptapImage.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: null,
        parseHTML: (el) => el.getAttribute("width"),
        renderHTML: (attrs) => (attrs.width ? { width: attrs.width } : {}),
      },
    };
  },
  addNodeView() {
    return ReactNodeViewRenderer(ImageNodeView);
  },
});

// ─── Toolbar config ────────────────────────────────────────────────

type ToolbarItem =
  | { type: "btn"; label: string; title: string; action: (e: Editor) => void; isActive?: (e: Editor) => boolean }
  | { type: "sep" };

const TOOLBAR: ToolbarItem[] = [
  { type: "btn", label: "H1", title: "제목 1", action: (e) => e.chain().focus().toggleHeading({ level: 1 }).run(), isActive: (e) => e.isActive("heading", { level: 1 }) },
  { type: "btn", label: "H2", title: "제목 2", action: (e) => e.chain().focus().toggleHeading({ level: 2 }).run(), isActive: (e) => e.isActive("heading", { level: 2 }) },
  { type: "btn", label: "H3", title: "제목 3", action: (e) => e.chain().focus().toggleHeading({ level: 3 }).run(), isActive: (e) => e.isActive("heading", { level: 3 }) },
  { type: "sep" },
  { type: "btn", label: "B", title: "굵게", action: (e) => e.chain().focus().toggleBold().run(), isActive: (e) => e.isActive("bold") },
  { type: "btn", label: "I", title: "기울임", action: (e) => e.chain().focus().toggleItalic().run(), isActive: (e) => e.isActive("italic") },
  { type: "btn", label: "~~", title: "취소선", action: (e) => e.chain().focus().toggleStrike().run(), isActive: (e) => e.isActive("strike") },
  { type: "btn", label: "`", title: "인라인 코드", action: (e) => e.chain().focus().toggleCode().run(), isActive: (e) => e.isActive("code") },
  { type: "sep" },
  { type: "btn", label: "```", title: "코드 블록", action: (e) => e.chain().focus().toggleCodeBlock().run(), isActive: (e) => e.isActive("codeBlock") },
  { type: "btn", label: '"', title: "인용", action: (e) => e.chain().focus().toggleBlockquote().run(), isActive: (e) => e.isActive("blockquote") },
  { type: "btn", label: "—", title: "구분선", action: (e) => e.chain().focus().setHorizontalRule().run() },
  { type: "sep" },
  { type: "btn", label: "• ", title: "목록", action: (e) => e.chain().focus().toggleBulletList().run(), isActive: (e) => e.isActive("bulletList") },
  { type: "btn", label: "1.", title: "번호 목록", action: (e) => e.chain().focus().toggleOrderedList().run(), isActive: (e) => e.isActive("orderedList") },
];

// ─── PostEditor ────────────────────────────────────────────────────

export function PostEditor({ slug, ideaId }: Props) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<Editor | null>(null);
  const [title, setTitle] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [existingSlug, setExistingSlug] = useState<string | null>(null);
  const [showUrlModal, setShowUrlModal] = useState(false);
  const [urlValue, setUrlValue] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [published, setPublished] = useState(false);
  const [lang, setLang] = useState<"auto" | "en" | "ko">("auto");
  const [customSlug, setCustomSlug] = useState("");
  const [serverPost, setServerPost] = useState<Post | null>(null);
  const [restore, setRestore] = useState<Backup | null>(null);
  // Bumped on every editor change so the component re-renders and `dirty` is recomputed.
  const [, setRevision] = useState(0);
  // What the server (or the initial load) last had; dirty means "differs from this".
  const baselineRef = useRef<string | null>(null);
  const [autosaveMsg, setAutosaveMsg] = useState("");
  const [translating, setTranslating] = useState(false);
  const [linkedIdea, setLinkedIdea] = useState<string | null>(ideaId ?? null);
  const savingRef = useRef(false);

  const loadCategories = useCallback(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  useEffect(() => { loadCategories(); }, [loadCategories]);

  const uploadAndInsert = useCallback(async (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.url && editorRef.current) {
        editorRef.current.chain().focus().setImage({ src: data.url, alt: "" }).run();
      }
    } catch {
      // silent
    }
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit,
      CustomImage.configure({ inline: false }),
      Placeholder.configure({
        placeholder: "여기에 작성하세요… 이미지는 Ctrl+V로 붙여넣거나 툴바 🖼 버튼을 사용하세요.",
      }),
    ],
    editorProps: {
      handlePaste(_view, event) {
        const items = event.clipboardData?.items;
        if (!items) return false;
        for (const item of Array.from(items)) {
          if (item.type.startsWith("image/")) {
            event.preventDefault();
            const file = item.getAsFile();
            if (file) {
              const fd = new FormData();
              fd.append("file", file);
              fetch("/api/upload", { method: "POST", body: fd })
                .then((r) => r.json())
                .then((data) => {
                  if (data.url && editorRef.current) {
                    editorRef.current.chain().focus().setImage({ src: data.url, alt: "" }).run();
                  }
                });
            }
            return true;
          }
        }
        return false;
      },
    },
    onCreate({ editor: e }) { editorRef.current = e; },
    onUpdate({ editor: e }) { editorRef.current = e; setRevision((r) => r + 1); },
    immediatelyRender: false,
  });

  // Load the post being edited, or prefill from an idea.
  useEffect(() => {
    if (!editor) return;
    if (slug) {
      fetch(`/api/posts/${slug}`)
        .then((r) => r.json())
        .then((post: Post) => {
          editor.commands.setContent(post.content);
          setTitle(post.title);
          setTags(post.tags);
          setCategoryId(post.categoryId ?? null);
          setExistingSlug(post.slug);
          setPublished(post.published);
          setLang(post.lang ?? "auto");
          setServerPost(post);
          baselineRef.current = JSON.stringify({
            title: post.title, content: editor.getHTML(), tags: post.tags, categoryId: post.categoryId ?? null,
          });
          // Offer a browser backup that is newer than what the server has.
          const backup = readBackup(backupKey(post.slug));
          const serverTime = Date.parse(post.updatedAt ?? post.createdAt);
          if (backup && backup.savedAt > serverTime && backup.content !== post.content) setRestore(backup);
        });
      return;
    }
    const backup = readBackup(backupKey(null));
    if (backup && (backup.title || backup.content.length > 7)) setRestore(backup);
    if (ideaId) {
      fetch(`/api/ideas/${ideaId}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((idea: { title: string; notes: string; tags: string[] } | null) => {
          if (!idea) return;
          setTitle(idea.title);
          setTags(idea.tags ?? []);
          if (idea.notes) editor.commands.setContent(notesToHtml(idea.notes));
        });
    }
  }, [slug, ideaId, editor]);

  const snapshot = editor
    ? JSON.stringify({ title, content: editor.getHTML(), tags, categoryId })
    : null;
  // A brand-new editor counts as clean until something is typed.
  const emptySnapshot = JSON.stringify({ title: "", content: "<p></p>", tags: [], categoryId: null });
  const dirty = snapshot !== null && snapshot !== (baselineRef.current ?? emptySnapshot);

  // Browser backup, one second after typing stops. Survives a closed tab or a
  // failed save; offered back on the next visit if newer than the server copy.
  useEffect(() => {
    if (!editor || !dirty) return;
    const t = setTimeout(() => {
      const backup: Backup = { title, content: editor.getHTML(), tags, categoryId, savedAt: Date.now() };
      try {
        localStorage.setItem(backupKey(existingSlug), JSON.stringify(backup));
      } catch {
        /* storage full or blocked */
      }
    }, 1000);
    return () => clearTimeout(t);
  });


  const linkIdea = async (postSlug: string) => {
    if (!linkedIdea) return;
    await fetch(`/api/ideas/${linkedIdea}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postSlug }),
    }).catch(() => {});
    setLinkedIdea(null);
  };

  /**
   * Save to the server. `publish` is the publish state to store; autosave
   * never changes it and never translates.
   */
  const save = async (publish: boolean, { autosave = false } = {}) => {
    if (!editor || savingRef.current) return;
    if (!title.trim()) { if (!autosave) setSaveMsg("제목을 입력해주세요."); return; }
    const content = editor.getHTML();
    if (!content || content === "<p></p>") { if (!autosave) setSaveMsg("내용을 입력해주세요."); return; }
    savingRef.current = true;
    if (!autosave) { setSaving(true); setSaveMsg(""); }
    const body = {
      title, content, tags, categoryId,
      published: publish,
      autosave,
      lang: lang === "auto" ? undefined : lang,
      slug: existingSlug ? undefined : customSlug.trim() || undefined,
    };
    try {
      const res = await fetch(existingSlug ? `/api/posts/${existingSlug}` : "/api/posts", {
        method: existingSlug ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const saved = await res.json();
      if (!res.ok) throw new Error(saved.error || "저장 실패");
      if (!existingSlug) {
        localStorage.removeItem(backupKey(null));
        await linkIdea(saved.slug);
        // Keep editing at the post's own URL so a reload doesn't start over.
        window.history.replaceState(null, "", `/admin/edit/${saved.slug}`);
      }
      localStorage.removeItem(backupKey(saved.slug));
      setExistingSlug(saved.slug);
      setPublished(saved.published);
      setServerPost(saved);
      baselineRef.current = JSON.stringify({ title, content, tags, categoryId });
      const time = new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" });
      if (autosave) {
        setAutosaveMsg(`자동 저장됨 ${time}`);
      } else {
        setSaveMsg(publish ? (published ? "저장 완료 ✓" : "발행 완료 ✓") : "임시저장 완료 ✓");
        setTimeout(() => setSaveMsg(""), 2500);
        if (publish && !published) setTimeout(() => router.push(`/blog/${saved.slug}`), 600);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "저장 실패";
      if (autosave) setAutosaveMsg(`자동 저장 실패: ${msg} (브라우저에는 백업됨)`);
      else setSaveMsg(msg);
    } finally {
      savingRef.current = false;
      if (!autosave) setSaving(false);
    }
  };

  // Server autosave for drafts only: a published post goes live on save, so
  // its edits wait for an explicit "변경사항 저장" (the browser backup still runs).
  useEffect(() => {
    if (!dirty || published || !title.trim()) return;
    const t = setTimeout(() => save(false, { autosave: true }), AUTOSAVE_MS);
    return () => clearTimeout(t);
  });

  const applyRestore = () => {
    if (!restore || !editor) return;
    editor.commands.setContent(restore.content);
    setTitle(restore.title);
    setTags(restore.tags);
    setCategoryId(restore.categoryId);
    setRestore(null);
  };

  const discardRestore = () => {
    localStorage.removeItem(backupKey(existingSlug));
    setRestore(null);
  };

  const translateNow = async (force: boolean) => {
    if (!existingSlug) return;
    if (dirty && !window.confirm("저장하지 않은 변경사항은 번역에 반영되지 않아요. 계속할까요?")) return;
    setTranslating(true);
    setSaveMsg("번역 중… (1–2분 걸릴 수 있어요)");
    try {
      const res = await fetch(`/api/posts/${existingSlug}/translate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ force }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.reason || "번역 실패");
      setSaveMsg(data.status === "done" ? "번역 완료 ✓" : `건너뜀: ${data.reason}`);
      const fresh = await fetch(`/api/posts/${existingSlug}`).then((r) => r.json());
      setServerPost(fresh);
    } catch (e) {
      setSaveMsg(e instanceof Error ? e.message : "번역 실패");
    } finally {
      setTranslating(false);
    }
  };

  const otherLang = (serverPost?.lang ?? "en") === "en" ? "ko" : "en";
  const translation = serverPost?.translations?.[otherLang];
  const translationLabel = !serverPost
    ? ""
    : serverPost.translationStatus === "pending"
      ? "번역 중…"
      : serverPost.translationStatus === "error"
        ? `번역 실패: ${serverPost.translationError ?? ""}`
        : translation
          ? `${otherLang === "ko" ? "한국어" : "English"} 번역 있음 (${translation.model === "original" ? "직접 작성" : "AI"})`
          : "번역 없음 (발행하면 자동 번역)";

  const insertUrlImage = () => {
    const url = urlValue.trim();
    if (!url || !editor) return;
    editor.chain().focus().setImage({ src: url, alt: "" }).run();
    setShowUrlModal(false);
    setUrlValue("");
  };

  const addTag = () => {
    const t = tagInput.trim().replace(/^#/, "");
    if (t && !tags.includes(t)) setTags((prev) => [...prev, t]);
    setTagInput("");
  };

  const removeTag = (t: string) => setTags((prev) => prev.filter((x) => x !== t));

  return (
    <div className={styles.editorLayout}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) uploadAndInsert(file);
          e.target.value = "";
        }}
      />

      {showUrlModal && (
        <div className={styles.imgModalOverlay} onClick={() => setShowUrlModal(false)}>
          <div className={styles.imgModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.imgModalHeader}>
              <span className={styles.imgModalTitle}>이미지 URL 삽입</span>
              <button className={styles.imgModalClose} onClick={() => setShowUrlModal(false)}>×</button>
            </div>
            <div className={styles.imgModalBody}>
              <input
                className={styles.imgUrlInput}
                placeholder="https://example.com/image.png"
                value={urlValue}
                onChange={(e) => setUrlValue(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") insertUrlImage(); }}
                autoFocus
              />
              <button
                className={styles.btnPrimary}
                onClick={insertUrlImage}
                style={{ width: "100%", marginTop: "0.75rem" }}
              >
                삽입
              </button>
            </div>
          </div>
        </div>
      )}

      <CategoryManager
        open={showCategoryManager}
        onClose={() => setShowCategoryManager(false)}
        onChange={(cats) => {
          setCategories(cats);
          if (categoryId && !cats.some((c) => c.id === categoryId)) setCategoryId(null);
        }}
      />

      <div className={styles.editorHeader}>
        <button
          className={styles.editorBack}
          onClick={() => router.push("/admin")}
        >
          ← Admin
        </button>
        <div className={styles.editorHeaderRight}>
          {autosaveMsg && !saveMsg && <span className={styles.editorStatus}>{autosaveMsg}</span>}
          {saveMsg && <span className={styles.editorSaveMsg}>{saveMsg}</span>}
          {published ? (
            <>
              <button
                className={styles.btnSecondary}
                onClick={() => window.confirm("이 글을 비공개(초안)로 돌릴까요?") && save(false)}
                disabled={saving}
                style={{ minHeight: 34, padding: "0.3rem 0.9rem", fontSize: "0.85rem" }}
              >
                비공개로 전환
              </button>
              <button
                className={styles.btnPrimary}
                onClick={() => save(true)}
                disabled={saving}
                style={{ minHeight: 34, padding: "0.3rem 0.9rem", fontSize: "0.85rem" }}
              >
                변경사항 저장
              </button>
            </>
          ) : (
            <>
              <button
                className={styles.btnSecondary}
                onClick={() => save(false)}
                disabled={saving}
                style={{ minHeight: 34, padding: "0.3rem 0.9rem", fontSize: "0.85rem" }}
              >
                임시저장
              </button>
              <button
                className={styles.btnPrimary}
                onClick={() => save(true)}
                disabled={saving}
                style={{ minHeight: 34, padding: "0.3rem 0.9rem", fontSize: "0.85rem" }}
              >
                발행 →
              </button>
            </>
          )}
        </div>
      </div>

      {restore && (
        <div className={styles.editorBanner} role="status">
          <span>
            이 브라우저에 더 최근에 작성한 내용이 있어요 (
            {new Date(restore.savedAt).toLocaleString("ko-KR")}).
          </span>
          <button className={styles.btnPrimary} onClick={applyRestore}>복원</button>
          <button className={styles.btnSecondary} onClick={discardRestore}>버리기</button>
        </div>
      )}

      <div className={styles.editorMeta}>
        <textarea
          className={styles.editorTitle}
          placeholder="제목을 입력하세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          rows={1}
          onInput={(e) => {
            const t = e.currentTarget;
            t.style.height = "auto";
            t.style.height = t.scrollHeight + "px";
          }}
        />
        <div className={styles.editorCategoryRow}>
          <span className={styles.editorCategoryLabel}>카테고리</span>
          <select
            className={styles.editorCategorySelect}
            value={categoryId ?? ""}
            onChange={(e) => setCategoryId(e.target.value || null)}
          >
            <option value="">없음</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button
            type="button"
            className={styles.editorCategoryManageBtn}
            onClick={() => setShowCategoryManager(true)}
          >
            관리
          </button>
        </div>
        <div className={styles.editorSlugRow}>
          <span className={styles.editorCategoryLabel}>주소</span>
          {existingSlug ? (
            <code className={styles.editorStatus}>/blog/{existingSlug}</code>
          ) : (
            <input
              className={styles.editorSlugInput}
              placeholder="자동 (영문 소문자-하이픈, 예: stripe-double-charge)"
              value={customSlug}
              onChange={(e) => setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
              aria-label="Custom URL slug"
            />
          )}
        </div>
        <div className={styles.editorLangRow}>
          <span className={styles.editorCategoryLabel}>원문 언어</span>
          <select
            className={styles.editorCategorySelect}
            value={lang}
            onChange={(e) => setLang(e.target.value as "auto" | "en" | "ko")}
          >
            <option value="auto">자동 감지</option>
            <option value="en">English</option>
            <option value="ko">한국어</option>
          </select>
          {serverPost && <span className={styles.editorStatus}>{translationLabel}</span>}
          {serverPost && (
            <button
              type="button"
              className={styles.editorCategoryManageBtn}
              disabled={translating}
              onClick={() => translateNow(Boolean(translation))}
              title={translation ? "기존 번역을 덮어써요" : "Nemotron으로 지금 번역"}
            >
              {translating ? "번역 중…" : translation ? "다시 번역" : "번역하기"}
            </button>
          )}
        </div>
        <div className={styles.editorTags}>
          {tags.map((t) => (
            <span key={t} className={styles.editorTag}>
              #{t}
              <button
                onClick={() => removeTag(t)}
                className={styles.editorTagRemove}
              >
                ×
              </button>
            </span>
          ))}
          <input
            className={styles.editorTagInput}
            placeholder="태그 추가 (Enter)"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); }
              if (e.key === "Backspace" && !tagInput && tags.length) setTags((prev) => prev.slice(0, -1));
            }}
          />
        </div>
      </div>

      <div className={styles.editorPane} style={{ flexDirection: "column" }}>
        <div className={styles.editorToolbar}>
          {TOOLBAR.map((item, i) =>
            item.type === "sep" ? (
              <div key={i} className={styles.toolbarSep} />
            ) : (
              <button
                key={item.label}
                title={item.title}
                className={`${styles.toolbarBtn} ${editor && item.isActive?.(editor) ? styles.toolbarBtnActive : ""}`}
                onMouseDown={(e) => { e.preventDefault(); if (editor) item.action(editor); }}
              >
                {item.label}
              </button>
            )
          )}
          <div className={styles.toolbarSep} />
          <button
            title="파일에서 이미지 삽입"
            className={styles.toolbarBtn}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
          >
            🖼
          </button>
          <button
            title="URL로 이미지 삽입"
            className={styles.toolbarBtn}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setShowUrlModal(true)}
          >
            🔗
          </button>
        </div>

        <div className={styles.editorContentWrap}>
          <EditorContent editor={editor} className={styles.editorContent} />
        </div>
      </div>
    </div>
  );
}
