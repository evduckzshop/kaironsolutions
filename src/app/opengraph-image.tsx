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
          background: "#080b12",
          backgroundImage:
            "radial-gradient(900px 500px at 10% -10%, rgba(59,130,246,0.28), transparent 60%), radial-gradient(700px 450px at 95% 10%, rgba(96,165,250,0.16), transparent 60%)",
          padding: 72,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 36,
            color: "#e6edf7",
            fontWeight: 700,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 20,
              height: 20,
              background: "#3b82f6",
              borderRadius: 4,
            }}
          />
          Kairon <span style={{ color: "#60a5fa" }}>Solutions</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              lineHeight: 1.1,
              color: "#e6edf7",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              maxWidth: 950,
            }}
          >
            Whatever&apos;s slowing you down, we build the fix.
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#95a3bc", maxWidth: 900 }}>
            Custom automation for small businesses
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#3b82f6",
            color: "#ffffff",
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
