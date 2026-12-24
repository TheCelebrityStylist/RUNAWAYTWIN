// Vertical Pinterest image (1000x1500): one key piece from a style-type guide.
import { ImageResponse } from "next/og";
import { getStyleType } from "@/lib/styleTypes";
import { ARCHETYPES } from "@/lib/styleQuiz";

export const dynamic = "force-static";
export async function generateStaticParams() {
  const { STYLE_TYPES } = await import("@/lib/styleTypes");
  return STYLE_TYPES.flatMap((s) => s.pieces.map((_, i) => ({ slug: s.slug, n: String(i + 1) })));
}

export function GET(_: Request, { params }: { params: { slug: string; n: string } }) {
  const s = getStyleType(params.slug);
  const i = Number(params.n) - 1;
  const p = s?.pieces[i];
  if (!s || !p) return new Response("Not found", { status: 404 });
  const a = ARCHETYPES[s.key];
  const dark = i % 2 === 1;
  const bg = dark ? "#1A1A1A" : "#F3EFE7";
  const fg = dark ? "#FFFFFF" : "#1A1A1A";
  const accent = dark ? "#C9A96E" : "#8A6030";
  const soft = dark ? "#E6DFD4" : "#4A4540";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: bg, color: fg }}>
      <div style={{ display: "flex", height: 420 }}>
        {a.palette.map((c) => <div key={c} style={{ display: "flex", flex: 1, background: c }} />)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "64px 72px" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: accent, fontWeight: 700 }}>{`${a.name.toUpperCase()} · KEY PIECE ${i + 1} OF 6`}</div>
        <div style={{ display: "flex", fontSize: p.name.length > 22 ? 92 : 108, lineHeight: 1.02, marginTop: 30 }}>{p.name}</div>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: accent, fontWeight: 700, marginTop: 60 }}>WHAT TO LOOK FOR</div>
        <div style={{ display: "flex", fontSize: 40, color: soft, marginTop: 20, lineHeight: 1.35 }}>{p.lookFor}</div>
        <div style={{ display: "flex", flex: 1 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `2px solid ${dark ? "#3A3530" : "#D8CFC2"}`, paddingTop: 28 }}>
          <div style={{ display: "flex", fontSize: 40 }}>RunwayTwin</div>
          <div style={{ display: "flex", fontSize: 28, color: accent }}>{`All 6 ${a.name.toLowerCase()} pieces`}</div>
        </div>
      </div>
    </div>,
    { width: 1000, height: 1500 },
  );
}
