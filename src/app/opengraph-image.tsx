import { ImageResponse } from "next/og";

export const alt = "Baleegh Al-Soriehy — Full Stack Developer";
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
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 20% 10%, rgba(124,92,255,.45), transparent 50%), radial-gradient(circle at 90% 90%, rgba(34,211,238,.3), transparent 45%), #06060b",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, color: "#22d3ee" }}>
          <div style={{ width: 70, height: 70, borderRadius: 18, background: "linear-gradient(135deg,#a78bfa,#7c5cff,#22d3ee)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 800, color: "white" }}>
            B
          </div>
          {"<FullStack />"}
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, marginTop: 40, letterSpacing: -2 }}>Baleegh Al-Soriehy</div>
        <div style={{ fontSize: 38, marginTop: 16, color: "#a1a1b5" }}>Next.js · React · TypeScript · Prisma · PostgreSQL</div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#a78bfa" }}>Riyadh, Saudi Arabia — open to new opportunities</div>
      </div>
    ),
    size,
  );
}
