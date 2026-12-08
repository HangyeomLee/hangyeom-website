import { NextResponse } from "next/server";
import { postSearchItems, staticSearchItems } from "@/lib/search-index";

// Rebuilt at most every 5 minutes; posts change rarely.
export const revalidate = 300;

export async function GET() {
  const posts = await postSearchItems().catch(() => []);
  return NextResponse.json([...staticSearchItems(), ...posts]);
}
