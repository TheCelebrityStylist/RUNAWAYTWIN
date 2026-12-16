import { ImageResponse } from "next/og";
import { ARCHETYPES } from "@/lib/styleQuiz";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "RunwayTwin style quiz";

export default function Image() {
  const all = Object.values(ARCHETYPES);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1A1A1A", color: "#fff", padding: "60px 72px" }}>
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#C9A96E", fontWeight: 700 }}>STYLE QUIZ · 7 QUESTIONS · FREE</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 104, lineHeight: 1 }}>What&apos;s your style?</div>
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: 30, fontSize: 26, color: "#BFBAB5" }}>
          {all.map((a, i) => <div key={a.key} style={{ display: "flex", marginRight: 18 }}>{a.name}{i < all.length - 1 ? " ·" : ""}</div>)}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #2E2B28", paddingTop: 22 }}>
        <div style={{ display: "flex", fontSize: 32 }}>RunwayTwin</div>
        <div style={{ display: "flex", fontSize: 22, color: "#C9A96E" }}>runwaytwin.com/style-quiz</div>
      </div>
    </div>,
    size,
  );
}
