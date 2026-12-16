import { ImageResponse } from "next/og";
import { getDupe } from "@/lib/dupes";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "RunwayTwin dupe guide";

export default function Image({ params }: { params: { slug: string } }) {
  const d = getDupe(params.slug);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1A1A1A", color: "#fff", padding: "60px 72px" }}>
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#C9A96E", fontWeight: 700 }}>DUPE GUIDE · {(d?.brand || "").toUpperCase()}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: (d?.original.length || 0) > 26 ? 72 : 88, lineHeight: 1.04 }}>{d?.original || "Designer dupes"}</div>
        <div style={{ display: "flex", fontSize: 36, color: "#C9A96E", marginTop: 18 }}>The look, not the logo.</div>
        <div style={{ display: "flex", fontSize: 26, color: "#BFBAB5", marginTop: 18 }}>Look-alikes new · the real one pre-loved</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #2E2B28", paddingTop: 22 }}>
        <div style={{ display: "flex", fontSize: 32 }}>RunwayTwin</div>
        <div style={{ display: "flex", fontSize: 22, color: "#C9A96E" }}>runwaytwin.com/dupes</div>
      </div>
    </div>,
    size,
  );
}
