import { NextResponse, after } from "next/server";
import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { sanitizePostHtml } from "@/lib/sanitize";
import { isAdmin } from "@/lib/auth";
import { extractExcerpt, isLang, normalize, normalizeForList } from "@/lib/posts";
import { cleanCustomSlug, slugify } from "@/lib/slug";
import { detectLang, runPostTranslation } from "@/lib/post-translation";
import { isSameOrigin } from "@/lib/origin";

// Translation runs after the response; give it room.
export const maxDuration = 300;

export async function GET() {
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  const admin = await isAdmin();

  let query = supabase.from("posts").select("*").order("created_at", { ascending: false });
  if (!admin) query = query.eq("published", true);

  const { data, error } = await query;
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
  return NextResponse.json((data ?? []).map(normalizeForList));
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, tags, published, categoryId } = body;
  const content = sanitizePostHtml(typeof body.content === "string" ? body.content : "");

  if (!title?.trim()) return NextResponse.json({ error: "title required" }, { status: 400 });

  const slug = cleanCustomSlug(body.slug) ?? slugify(title);
  const excerpt = extractExcerpt(content);
  const lang = isLang(body.lang) ? body.lang : detectLang(title, content);

  const { data, error } = await supabase
    .from("posts")
    .insert({
      slug, title, content, excerpt, lang,
      tags: tags ?? [], published: published ?? false, category_id: categoryId ?? null,
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    const taken = error.code === "23505";
    return NextResponse.json({ error: taken ? "slug already used" : "internal error" }, { status: taken ? 409 : 500 });
  }
  if (data.published) after(() => runPostTranslation(data.slug));
  revalidatePath("/blog", "layout");
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
  return NextResponse.json(normalize(data), { status: 201 });
}
