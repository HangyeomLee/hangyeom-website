import "server-only";
import crypto from "crypto";
import { sanitizePostHtml } from "./sanitize";
import { extractExcerpt } from "./posts";

export type Lang = "en" | "ko";

export type Translation = {
  title: string;
  content: string;
  excerpt: string;
  /** NVIDIA model id, or "original" when a person wrote it. */
  model: string;
  translatedAt: string;
  /** Hash of the source title+content this was made from. */
  sourceHash?: string;
};

export type TranslatablePost = {
  title: string;
  content: string;
  lang: Lang;
  translations: Partial<Record<Lang, Translation>>;
};

const BASE_URL = "https://integrate.api.nvidia.com/v1";
export const DEFAULT_MODEL = "nvidia/nemotron-3-ultra-550b-a55b";
// Big enough for a few paragraphs, small enough that one slow chunk doesn't
// eat the whole function budget.
const CHUNK_CHARS = 6000;

const LANG_NAME: Record<Lang, string> = { en: "English", ko: "Korean" };

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "ko" : "en";
}

export function sourceHash(title: string, content: string) {
  return crypto.createHash("sha256").update(`${title}\n${content}`).digest("hex").slice(0, 16);
}

export function translationEnabled() {
  return Boolean(process.env.NVIDIA_API_KEY);
}

/**
 * Split HTML into chunks at top-level block boundaries, never inside a tag or
 * a <pre> block, so every chunk is valid HTML the model can translate alone.
 */
export function chunkHtml(html: string, max = CHUNK_CHARS): string[] {
  const blocks = html.match(/<(pre|ul|ol|blockquote)[\s>][\s\S]*?<\/\1>|<[^>]+>[^<]*(?:<(?!\/?(?:p|h[1-6]|pre|ul|ol|blockquote|hr)[\s>/])[^<]*)*(?:<\/(?:p|h[1-6])>)?|[^<]+/g) ?? [html];
  const chunks: string[] = [];
  let current = "";
  for (const block of blocks) {
    if (current && current.length + block.length > max) {
      chunks.push(current);
      current = "";
    }
    current += block;
  }
  if (current.trim()) chunks.push(current);
  return chunks;
}

async function callModel(system: string, user: string): Promise<string> {
  const key = process.env.NVIDIA_API_KEY;
  if (!key) throw new Error("NVIDIA_API_KEY is not set");
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.NVIDIA_TRANSLATE_MODEL || DEFAULT_MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.2,
      max_tokens: 8192,
      // Translation needs no chain of thought; skipping it is much faster.
      chat_template_kwargs: { enable_thinking: false },
    }),
    signal: AbortSignal.timeout(120_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`NVIDIA API ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = await res.json();
  const text: unknown = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) throw new Error("NVIDIA API returned no text");
  return stripFences(text.trim());
}

function stripFences(text: string) {
  return text.replace(/^```(?:html)?\s*\n?/i, "").replace(/\n?```$/, "").trim();
}

function htmlSystemPrompt(from: Lang, to: Lang) {
  return [
    `You translate blog posts from ${LANG_NAME[from]} to ${LANG_NAME[to]}.`,
    "The author is a software engineer writing first-person incident write-ups. Keep the voice: plain, direct, short sentences, no added flourish.",
    "Input is an HTML fragment. Output the same HTML fragment, translated.",
    "Rules:",
    "- Keep every tag, attribute and the tag order exactly. Translate only human-readable text.",
    "- Inside <pre><code> blocks, translate code comments only; never change code.",
    "- Keep product names, API names, identifiers, numbers and URLs as they are.",
    to === "ko"
      ? "- Write natural Korean in the 한다/했다 plain style, as a Korean engineer would write a blog."
      : "- Write natural English, as a North American engineer would write a blog.",
    "- Output only the translated HTML. No explanations, no code fences.",
  ].join("\n");
}

export async function translateHtml(html: string, from: Lang, to: Lang): Promise<string> {
  const out: string[] = [];
  for (const chunk of chunkHtml(html)) {
    out.push(await callModel(htmlSystemPrompt(from, to), chunk));
  }
  return sanitizePostHtml(out.join("\n"));
}

export async function translateTitle(title: string, from: Lang, to: Lang): Promise<string> {
  const text = await callModel(
    `Translate this blog post title from ${LANG_NAME[from]} to ${LANG_NAME[to]}. Keep it short and natural. Output only the translated title, no quotes.`,
    title,
  );
  return text.split("\n")[0].replace(/^["“'']|["”'']$/g, "").trim();
}

export type TranslateResult =
  | { status: "skipped"; reason: string }
  | { status: "done"; lang: Lang; translation: Translation };

/**
 * Produce the translation a post is missing or that is out of date.
 * - Up to date (same source hash): skip unless forced.
 * - Hand-written translation ("original"): keep its body, only fill in a title
 *   that was never translated, unless forced.
 */
export async function translatePost(post: TranslatablePost, force = false): Promise<TranslateResult> {
  const from = post.lang;
  const to = otherLang(from);
  const existing = post.translations[to];
  const hash = sourceHash(post.title, post.content);

  if (!force && existing?.sourceHash === hash) {
    return { status: "skipped", reason: "translation is up to date" };
  }

  const model = process.env.NVIDIA_TRANSLATE_MODEL || DEFAULT_MODEL;
  const now = new Date().toISOString();

  if (!force && existing?.model === "original") {
    if (existing.title && existing.title !== post.title) {
      return { status: "skipped", reason: "hand-written translation kept" };
    }
    return {
      status: "done",
      lang: to,
      translation: { ...existing, title: await translateTitle(post.title, from, to), translatedAt: now },
    };
  }

  const [title, content] = [
    await translateTitle(post.title, from, to),
    await translateHtml(post.content, from, to),
  ];
  return {
    status: "done",
    lang: to,
    translation: { title, content, excerpt: extractExcerpt(content), model, translatedAt: now, sourceHash: hash },
  };
}
