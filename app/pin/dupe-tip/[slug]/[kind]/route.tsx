// Dupe tip pins: "signature" (what makes the original) and "line" (dupe vs counterfeit).
import { ImageResponse } from "next/og";
import { getDupe } from "@/lib/dupes";
import { PinCard } from "@/lib/pinCard";

export const dynamic = "force-static";
export async function generateStaticParams() {
  const { DUPES } = await import("@/lib/dupes");
  return DUPES.flatMap((d) => ["signature", "line"].map((kind) => ({ slug: d.slug, kind })));
}

export function GET(_: Request, { params }: { params: { slug: string; kind: string } }) {
  const d = getDupe(params.slug);
  if (!d || !["signature", "line"].includes(params.kind)) return new Response("Not found", { status: 404 });
  const card = params.kind === "signature"
    ? <PinCard label={`${d.brand} · what makes it`} title={`What makes the ${d.original} recognisable`} list={d.signature} footer="runwaytwin.com/dupes" />
    : <PinCard dark label={`${d.original} · dupe or counterfeit?`} title="Where the line is" body={d.avoid} footer="runwaytwin.com/dupes" />;
  return new ImageResponse(card, { width: 1000, height: 1500 });
}
