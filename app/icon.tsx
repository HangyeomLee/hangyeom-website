import { ImageResponse } from "next/og";

// Generated at build time, so there is no binary to keep in sync with the palette.
export const size = { width: 32, height: 32 };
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
          background: "#0C0C0C",
          color: "#F7F7F5",
          fontFamily: "Georgia, serif",
          fontSize: "17px",
          fontWeight: 600,
          letterSpacing: "-0.04em",
          borderRadius: "7px",
        }}
      >
        HL
      </div>
    ),
    size,
  );
}
