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
          background: "#000000",
          position: "relative",
        }}
      >
        {/* Crisp monochrome panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "56px 60px",
            borderRadius: 24,
            background: "#0a0a0a",
            border: "1px solid rgba(255,255,255,0.22)",
          }}
        >
          <div
            style={{
              fontSize: 22,
              color: "rgba(255,255,255,0.55)",
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </div>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              color: "#ffffff",
              marginTop: 18,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 34,
              color: "rgba(255,255,255,0.75)",
              marginTop: 20,
            }}
          >
            {profile.role}
          </div>
        </div>
      </div>
    ),
    size
  );
}
