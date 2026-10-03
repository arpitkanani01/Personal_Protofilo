import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Arpit Kanani — Full Stack & AI/ML Engineer";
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
          justifyContent: "space-between",
          backgroundColor: "#f6f4ef",
          color: "#16130e",
          padding: "72px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#d9431c"
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#5b564d"
            }}
          >
            Portfolio — 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>
            Arpit Kanani
          </div>
          <div style={{ fontSize: 34, color: "#5b564d", marginTop: 18 }}>
            Full Stack & AI/ML Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e4e0d7",
            paddingTop: 28,
            fontSize: 22,
            color: "#767065"
          }}
        >
          <div style={{ display: "flex" }}>Morbi, Gujarat — India</div>
          <div style={{ display: "flex", color: "#d9431c" }}>
            Available for work
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
