// Tip pins per style guide: mistake-1..3, budget-1..3, faq-1..2, palette.
import { ImageResponse } from "next/og";
import { getStyleType } from "@/lib/styleTypes";
import { ARCHETYPES } from "@/lib/styleQuiz";
import { PinCard, firstSentence } from "@/lib/pinCard";

export const dynamic = "force-static";
const KINDS = ["mistake-1", "mistake-2", "mistake-3", "budget-1", "budget-2", "budget-3", "faq-1", "faq-2", "palette"];
export async function generateStaticParams() {
  const { STYLE_TYPES } = await import("@/lib/styleTypes");
  return STYLE_TYPES.flatMap((s) => KINDS.map((kind) => ({ slug: s.slug, kind })));
}

export function GET(_: Request, { params }: { params: { slug: string; kind: string } }) {
  const s = getStyleType(params.slug);
  if (!s || !KINDS.includes(params.kind)) return new Response("Not found", { status: 404 });
  const a = ARCHETYPES[s.key];
  const [type, n] = params.kind.split("-");
  const i = Number(n) - 1;
  const footer = `The ${a.name.toLowerCase()} guide`;
  let card;
  if (type === "mistake") {
    const [t, b] = firstSentence(s.mistakes[i]);
    card = <PinCard dark label={`${a.name} · mistake to avoid`} title={t} body={b} palette={a.palette} footer={footer} />;
  } else if (type === "budget") {
    const [t, b] = firstSentence(s.budget[i]);
    card = <PinCard label={`${a.name} · where to spend, where to save`} title={t} body={b} palette={a.palette} footer={footer} />;
  } else if (type === "faq") {
    card = <PinCard dark={i === 1} label={`${a.name} · asked and answered`} title={s.faq[i].q} body={s.faq[i].a} footer={footer} />;
  } else {
    card = <PinCard label={`${a.name} · the palette`} title={`The ${a.name.toLowerCase()} colours`} list={[s.colours, s.fabrics, s.shoes]} palette={a.palette} footer={footer} />;
  }
  return new ImageResponse(card, { width: 1000, height: 1500 });
}
