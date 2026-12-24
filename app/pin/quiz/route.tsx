// Vertical Pinterest image (1000x1500) for the style quiz.
import { ImageResponse } from "next/og";
import { ARCHETYPES } from "@/lib/styleQuiz";

export const dynamic = "force-static";

export function GET() {
  const all = Object.values(ARCHETYPES);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#1A1A1A", color: "#fff", padding: "80px 72px" }}>
      <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#C9A96E", fontWeight: 700 }}>7 QUESTIONS · FREE · NO SIGN-UP</div>
      <div style={{ display: "flex", fontSize: 130, lineHeight: 1, marginTop: 40 }}>What&apos;s your style?</div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 60 }}>
        {all.map((a) => (
          <div key={a.key} style={{ display: "flex", alignItems: "center", marginTop: 22 }}>
            {a.palette.slice(0, 3).map((c) => <div key={c} style={{ display: "flex", width: 34, height: 34, borderRadius: 17, background: c, marginRight: 8, border: "2px solid #3A3632" }} />)}
            <div style={{ display: "flex", fontSize: 40, marginLeft: 18 }}>{a.name}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #2E2B28", paddingTop: 28 }}>
        <div style={{ display: "flex", fontSize: 40 }}>RunwayTwin</div>
        <div style={{ display: "flex", fontSize: 28, color: "#C9A96E" }}>Take the quiz</div>
      </div>
    </div>,
    { width: 1000, height: 1500 },
  );
}
