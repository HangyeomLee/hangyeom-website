import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { runPostTranslation } from "@/lib/post-translation";
import { translationEnabled } from "@/lib/translate";
import { isSameOrigin } from "@/lib/origin";

// Long posts are translated chunk by chunk; this can take a minute or two.
export const maxDuration = 300;

/** Admin: translate a post now. `{ force: true }` overwrites an existing translation. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!translationEnabled()) {
    return NextResponse.json({ error: "NVIDIA_API_KEY is not set on the server" }, { status: 503 });
  }
  const { slug } = await params;
  const body = await req.json().catch(() => ({}));
  const result = await runPostTranslation(slug, body?.force === true);
  const status = result.status === "error" ? 502 : 200;
  return NextResponse.json(result, { status });
}
