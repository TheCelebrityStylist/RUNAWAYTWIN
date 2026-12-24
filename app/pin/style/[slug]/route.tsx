// Vertical Pinterest image (1000x1500) for a style-type guide.
import { ImageResponse } from "next/og";
import { getStyleType } from "@/lib/styleTypes";
import { ARCHETYPES } from "@/lib/styleQuiz";

export const dynamic = "force-static";
export async function generateStaticParams() {
  const { STYLE_TYPES } = await import("@/lib/styleTypes");
  return STYLE_TYPES.map((s) => ({ slug: s.slug }));
}

export function GET(_: Request, { params }: { params: { slug: string } }) {
  const s = getStyleType(params.slug);
  if (!s) return new Response("Not found", { status: 404 });
  const a = ARCHETYPES[s.key];
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F3EFE7", color: "#1A1A1A", padding: "80px 72px" }}>
      <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#8A6030", fontWeight: 700 }}>STYLE GUIDE</div>
      <div style={{ display: "flex", fontSize: 112, lineHeight: 1, marginTop: 36 }}>{a.name}</div>
      <div style={{ display: "flex", fontSize: 34, color: "#5C5752", marginTop: 28, lineHeight: 1.3 }}>{a.formula}</div>
      <div style={{ display: "flex", marginTop: 56 }}>
        {a.palette.map((c) => <div key={c} style={{ display: "flex", flex: 1, height: 300, background: c, marginRight: 14, borderRadius: 18 }} />)}
      </div>
      <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#8A6030", fontWeight: 700, marginTop: 56 }}>THE 6 PIECES</div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 18 }}>
        {s.pieces.map((p, i) => <div key={p.name} style={{ display: "flex", fontSize: 36, marginTop: 10 }}>{`${i + 1}. ${p.name}`}</div>)}
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #D8CFC2", paddingTop: 28 }}>
        <div style={{ display: "flex", fontSize: 40 }}>RunwayTwin</div>
        <div style={{ display: "flex", fontSize: 28, color: "#8A6030" }}>Where to buy each piece</div>
      </div>
    </div>,
    { width: 1000, height: 1500 },
  );
}
