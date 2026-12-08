import { ImageResponse } from "next/og";

// Generated at build time, so there is no binary to keep in sync with the palette.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1C1A16",
          color: "#FBFAF7",
          fontFamily: "Georgia, serif",
          fontSize: "88px",
          fontWeight: 600,
          letterSpacing: "-0.04em",
          borderRadius: "36px",
        }}
      >
        HL
      </div>
    ),
    size,
  );
}
