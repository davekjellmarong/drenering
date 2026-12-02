import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

// Facebook and LinkedIn don't render SVG og:image, so every article, guide
// and city page gets a PNG card generated at build time (static export).
export function renderOgImage(title: string, label: string) {
  const fontSize = title.length > 70 ? 56 : title.length > 45 ? 68 : 80;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1e3a8a",
          color: "#ffffff",
          padding: "70px 80px",
          borderBottom: "24px solid #60a5fa",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#bfdbfe",
            textTransform: "uppercase",
            letterSpacing: 3,
          }}
        >
          {label}
        </div>
        <div style={{ display: "flex", fontSize, fontWeight: 700, lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 38, color: "#bfdbfe" }}>
          dindrenering.no
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
