import "server-only";
import { revalidatePath } from "next/cache";
import { getSupabase } from "./supabase";
import { normalize, type Lang } from "./posts";
import { translatePost, translationEnabled } from "./translate";

/** Guess a post's language from its text: mostly Hangul means Korean. */
export function detectLang(title: string, html: string): Lang {
  const text = `${title} ${html.replace(/<[^>]+>/g, " ")}`;
  const hangul = (text.match(/[가-힣]/g) ?? []).length;
  const latin = (text.match(/[A-Za-z]/g) ?? []).length;
  // A Korean syllable carries about as much as 2–3 Latin letters.
  return hangul * 2.5 > latin ? "ko" : "en";
}

/**
 * Translate one post and store the result on its row. Never throws: failures
 * are written to translation_status/translation_error for the admin to see.
 */
export async function runPostTranslation(slug: string, force = false) {
  const supabase = getSupabase();
  if (!supabase || !translationEnabled()) return { status: "skipped" as const, reason: "translation not configured" };

  const { data, error } = await supabase.from("posts").select("*").eq("slug", slug).single();
  if (error || !data) return { status: "skipped" as const, reason: "post not found" };
  const post = normalize(data);
  if (!post.title.trim() || !post.content.trim()) return { status: "skipped" as const, reason: "empty post" };

  await supabase.from("posts").update({ translation_status: "pending", translation_error: null }).eq("id", post.id);

  try {
    const result = await translatePost(post, force);
    if (result.status === "skipped") {
      await supabase.from("posts").update({ translation_status: "done" }).eq("id", post.id);
      return result;
    }
    const translations = { ...post.translations, [result.lang]: result.translation };
    const { error: saveError } = await supabase
      .from("posts")
      .update({ translations, translation_status: "done", translation_error: null })
      .eq("id", post.id);
    if (saveError) throw new Error(saveError.message);
    if (post.published) {
      revalidatePath(`/blog/${post.slug}`);
      revalidatePath("/blog");
    }
    return result;
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error(`translation failed for ${slug}:`, message);
    await supabase
      .from("posts")
      .update({ translation_status: "error", translation_error: message.slice(0, 500) })
      .eq("id", post.id);
    return { status: "error" as const, reason: message };
  }
}
