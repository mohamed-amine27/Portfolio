import { ImageResponse } from "next/og";
import { content, profile } from "@/lib/data";

export const alt = content.fr.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const stats = content.en.hero.stats.slice(0, 3);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 78% 30%, rgba(91,141,255,0.35), transparent 45%), radial-gradient(circle at 92% 80%, rgba(160,107,255,0.3), transparent 40%), #05060d",
          color: "#eef0fa",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#7fa8ff", letterSpacing: 2 }}>AI ENGINEER · MOKAI · 11 AGENTS</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 34, color: "#939ab8", marginTop: 22 }}>{content.en.hero.statement.replace(/\u2011/g, "-")}</div>
        </div>
        <div style={{ display: "flex", gap: 56 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 44, fontWeight: 700, color: "#c197ff" }}>{s.value}</span>
              <span style={{ fontSize: 20, color: "#939ab8" }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
