import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";

export const alt = "Blog post by Hangyeom Christian Lee";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 60;

export default async function PostOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  const title = post?.title ?? "Writing";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "90px",
          background: "#F7F7F5",
          color: "#0C0C0C",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: "28px", color: "#6B6B68" }}>Writing</div>
        <div style={{ fontSize: title.length > 60 ? "56px" : "68px", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div style={{ width: "80px", height: "3px", background: "#2B5CFF" }} />
          <div style={{ fontSize: "28px", color: "#3A3A38" }}>Hangyeom Christian Lee</div>
        </div>
      </div>
    ),
    size
  );
}
