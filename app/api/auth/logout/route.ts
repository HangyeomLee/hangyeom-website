import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/auth";
import { isSameOrigin } from "@/lib/origin";

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
