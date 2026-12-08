import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Vercel Cron pings this daily (see vercel.json) so the Supabase free-tier
// project registers activity and never gets auto-paused (7-day inactivity rule).
export async function GET(req: Request) {
  // Vercel Cron sends `Authorization: Bearer $CRON_SECRET` when CRON_SECRET is set.
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ error: "service unavailable" }, { status: 503 });
  const { count, error } = await supabase
    .from("posts")
    .select("id", { count: "exact", head: true });

  if (error) {
    console.error(error);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
  return NextResponse.json({ status: "alive", posts: count ?? 0 });
}
