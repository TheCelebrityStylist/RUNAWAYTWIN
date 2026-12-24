// Quiz teaser pin per archetype: "Is your style X?"
import { ImageResponse } from "next/og";
import { ARCHETYPES } from "@/lib/styleQuiz";
import { PinCard } from "@/lib/pinCard";

export const dynamic = "force-static";
export async function generateStaticParams() {
  return Object.keys(ARCHETYPES).map((key) => ({ key }));
}

export function GET(_: Request, { params }: { params: { key: string } }) {
  const a = (ARCHETYPES as Record<string, (typeof ARCHETYPES)[keyof typeof ARCHETYPES]>)[params.key];
  if (!a) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    <PinCard dark label="Style quiz · 7 questions" title={`Is your style ${a.name.toLowerCase()}?`} body={`${a.formula} Answer 7 quick questions and find out which of 8 style types you are, with the pieces to build it.`} palette={a.palette} footer="runwaytwin.com/style-quiz" />,
    { width: 1000, height: 1500 },
  );
}
