import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#edf0e0",
          padding: 72,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 36, color: "#3e5c3b", fontWeight: 700 }}>
          Kairon Solutions
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              lineHeight: 1.1,
              color: "#243020",
              fontWeight: 700,
              maxWidth: 950,
            }}
          >
            Stop doing the same task twice.
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#4e5c44", maxWidth: 900 }}>
            AI automations that give small businesses their time back
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#edb92e",
            color: "#3c2e05",
            fontSize: 28,
            fontWeight: 700,
            padding: "18px 36px",
            borderRadius: 16,
          }}
        >
          Book a free call
        </div>
      </div>
    ),
    size
  );
}
