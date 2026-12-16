import { ImageResponse } from "next/og";
import { getStyleType } from "@/lib/styleTypes";
import { ARCHETYPES } from "@/lib/styleQuiz";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "RunwayTwin style type";

export default function Image({ params }: { params: { slug: string } }) {
  const s = getStyleType(params.slug);
  const a = s ? ARCHETYPES[s.key] : null;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1A1A1A", color: "#fff", padding: "60px 72px" }}>
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#C9A96E", fontWeight: 700 }}>MY STYLE TYPE</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 96, lineHeight: 1.02 }}>{a?.name || "Style types"}</div>
        <div style={{ display: "flex", marginTop: 28 }}>
          {(a?.palette || []).map((c) => <div key={c} style={{ display: "flex", width: 56, height: 56, borderRadius: 28, background: c, marginRight: 16, border: "2px solid #3A3632" }} />)}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#BFBAB5", marginTop: 28, maxWidth: 1000 }}>{a?.formula || ""}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #2E2B28", paddingTop: 22 }}>
        <div style={{ display: "flex", fontSize: 32 }}>RunwayTwin</div>
        <div style={{ display: "flex", fontSize: 22, color: "#C9A96E" }}>What&apos;s yours? runwaytwin.com/style-quiz</div>
      </div>
    </div>,
    size,
  );
}
