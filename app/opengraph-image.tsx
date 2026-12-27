import { ImageResponse } from "next/og";

export const alt = "Hangyeom Christian Lee — Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          background: "#F7F7F5",
          color: "#0C0C0C",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: "80px", fontWeight: 600, letterSpacing: "-0.02em" }}>
          Hangyeom Christian Lee
        </div>
        <div style={{ fontSize: "34px", color: "#6B6B68", marginTop: "24px" }}>
          Developer. Systems Design Engineering at Waterloo.
        </div>
        <div
          style={{
            width: "120px",
            height: "3px",
            background: "#2B5CFF",
            marginTop: "48px",
          }}
        />
        <div style={{ fontSize: "28px", color: "#3A3A38", marginTop: "36px", lineHeight: 1.5 }}>
          I build systems that people who aren’t engineers run their jobs on.
        </div>
      </div>
    ),
    size
  );
}
