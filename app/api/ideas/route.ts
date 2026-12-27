import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { isAdmin } from "@/lib/auth";
import { ideaInput, normalizeIdea } from "@/lib/ideas";
import { isSameOrigin } from "@/lib/origin";

// Ideas are private notes: every method is admin-only.
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  const { data, error } = await supabase.from("ideas").select("*").order("updated_at", { ascending: false });
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
  return NextResponse.json((data ?? []).map(normalizeIdea));
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  const parsed = ideaInput(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const { data, error } = await supabase.from("ideas").insert(parsed.value).select().single();
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "internal error" }, { status: 500 });
  }
  return NextResponse.json(normalizeIdea(data), { status: 201 });
}
