import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Facebook and LinkedIn don't render SVG og:images, so every article, guide,
// service and city page gets a generated PNG (built statically by next/og).
export function renderOgImage(title: string, label: string) {
  const fontSize = title.length > 80 ? 52 : title.length > 55 ? 62 : 72;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
          color: "#ffffff",
          padding: "70px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#bfdbfe",
            letterSpacing: 1,
          }}
        >
          {label}
        </div>
        <div
          style={{
            display: "flex",
            fontSize,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            fontWeight: 700,
            color: "#eff6ff",
          }}
        >
          dindrenering.no
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
