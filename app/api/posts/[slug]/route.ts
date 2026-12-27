import { NextResponse, after } from "next/server";
import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { sanitizePostHtml } from "@/lib/sanitize";
import { isAdmin } from "@/lib/auth";
import { extractExcerpt, isLang, normalize } from "@/lib/posts";
import { detectLang, runPostTranslation } from "@/lib/post-translation";
import { isSameOrigin } from "@/lib/origin";

export const maxDuration = 300;

function revalidateBlog(slug: string) {
  revalidatePath("/blog", "layout");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  const { slug } = await params;
  const { data, error } = await supabase.from("posts").select("*").eq("slug", slug).single();
  if (error || !data) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (!data.published && !(await isAdmin())) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  return NextResponse.json(normalize(data));
}

/**
 * Update a post. With `autosave: true` only title/content/tags/category are
 * written: publish state is never touched and nothing is translated or
 * revalidated, so a timer can call this safely.
 */
export async function PUT(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { slug } = await params;
  const body = await req.json();
  const { title, tags, categoryId } = body;
  const autosave = body.autosave === true;
  const content = sanitizePostHtml(typeof body.content === "string" ? body.content : "");
  if (!title?.trim()) return NextResponse.json({ error: "title required" }, { status: 400 });

  const update: Record<string, unknown> = {
    title, content, tags, excerpt: extractExcerpt(content),
    category_id: categoryId ?? null,
    lang: isLang(body.lang) ? body.lang : detectLang(title, content),
    updated_at: new Date().toISOString(),
  };
  if (!autosave && typeof body.published === "boolean") update.published = body.published;

  const { data, error } = await supabase.from("posts").update(update).eq("slug", slug).select().single();
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
  if (!autosave) {
    if (data.published) after(() => runPostTranslation(data.slug));
    revalidateBlog(slug);
  }
  return NextResponse.json(normalize(data));
}

export async function DELETE(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { slug } = await params;
  const { error } = await supabase.from("posts").delete().eq("slug", slug);
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
  revalidateBlog(slug);
  return NextResponse.json({ ok: true });
}
