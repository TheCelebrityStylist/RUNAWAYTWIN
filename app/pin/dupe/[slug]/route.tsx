// Vertical Pinterest image (1000x1500) for a dupe guide.
import { ImageResponse } from "next/og";
import { getDupe } from "@/lib/dupes";

export const dynamic = "force-static";
export async function generateStaticParams() {
  const { DUPES } = await import("@/lib/dupes");
  return DUPES.map((d) => ({ slug: d.slug }));
}

export function GET(_: Request, { params }: { params: { slug: string } }) {
  const d = getDupe(params.slug);
  if (!d) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#1A1A1A", color: "#fff", padding: "80px 72px" }}>
      <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#C9A96E", fontWeight: 700 }}>{`DUPE GUIDE · ${d.brand.toUpperCase()}`}</div>
      <div style={{ display: "flex", fontSize: d.original.length > 24 ? 92 : 112, lineHeight: 1.02, marginTop: 36 }}>{d.original}</div>
      <div style={{ display: "flex", fontSize: 48, color: "#C9A96E", marginTop: 30 }}>The look, not the logo.</div>
      <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#C9A96E", fontWeight: 700, marginTop: 80 }}>WHAT TO LOOK FOR</div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 18 }}>
        {d.lookFor.map((x) => <div key={x} style={{ display: "flex", fontSize: 34, color: "#E6DFD4", marginTop: 16, lineHeight: 1.3 }}>{`— ${x}`}</div>)}
      </div>
      <div style={{ display: "flex", flex: 1 }} />
      <div style={{ display: "flex", flexDirection: "column", background: "#2A2622", borderRadius: 24, padding: "32px 36px" }}>
        <div style={{ display: "flex", fontSize: 34 }}>Look-alikes new, or the real one pre-loved</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 36 }}>
        <div style={{ display: "flex", fontSize: 40 }}>RunwayTwin</div>
        <div style={{ display: "flex", fontSize: 28, color: "#C9A96E" }}>runwaytwin.com/dupes</div>
      </div>
    </div>,
    { width: 1000, height: 1500 },
  );
}
