import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { isAdmin } from "@/lib/auth";
import { IMAGE_TYPES, matchesImageSignature } from "@/lib/image-signature";
import { isSameOrigin } from "@/lib/origin";

const BUCKET = "blog-images";
const MAX_SIZE = 10 * 1024 * 1024;

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "no file" }, { status: 400 });

  if (!(file.type in IMAGE_TYPES))
    return NextResponse.json({ error: "이미지 파일만 업로드 가능합니다." }, { status: 400 });

  if (file.size > MAX_SIZE)
    return NextResponse.json({ error: "파일 크기는 10MB 이하여야 합니다." }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  if (!matchesImageSignature(file.type, buffer))
    return NextResponse.json({ error: "이미지 파일만 업로드 가능합니다." }, { status: 400 });

  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${IMAGE_TYPES[file.type]}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(filename, buffer, { contentType: file.type, upsert: false });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "upload failed" }, { status: 500 });
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
  return NextResponse.json({ url: data.publicUrl });
}
