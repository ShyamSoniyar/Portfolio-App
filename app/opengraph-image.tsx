import { ImageResponse } from "next/og";
import { profile } from "./lib/data";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #0a0503 0%, #2a0b06 50%, #0a0503 100%)",
          position: "relative",
        }}
      >
        {/* Aurora orbs */}
        <div
          style={{
            position: "absolute",
            top: -160,
            left: -100,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background: "radial-gradient(circle, #ff4d2e 0%, transparent 70%)",
            opacity: 0.55,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            right: -120,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: "radial-gradient(circle, #ff8a1e 0%, transparent 70%)",
            opacity: 0.4,
          }}
        />

        {/* Glass panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "56px 60px",
            borderRadius: 40,
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <div
            style={{
              fontSize: 26,
              color: "#d0a89a",
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              color: "#ffffff",
              marginTop: 18,
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div style={{ fontSize: 38, color: "#ff8a4e", marginTop: 20 }}>
            {profile.role}
          </div>
        </div>
      </div>
    ),
    size
  );
}
