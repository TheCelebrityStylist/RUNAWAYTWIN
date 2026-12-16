import Link from "next/link";
import type { Metadata } from "next";
import { STYLE_TYPES } from "@/lib/styleTypes";
import { ARCHETYPES } from "@/lib/styleQuiz";

const URL_ = "https://runwaytwin.com/style-types";
const TITLE = "Fashion Style Types: 8 Styles, Their Key Pieces and Who Wears Them";
const DESC = "Quiet luxury, Parisian chic, model off-duty, street luxe and four more. What each style type is, the six pieces it's built on, and where to shop them.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL_ },
  openGraph: { title: TITLE, description: DESC, url: URL_, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-14 pb-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-neutral-500">
        <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>›</span> <span>Style types</span>
      </nav>
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Style types</p>
      <h1 className="font-serif text-[40px] leading-[1.05] tracking-tight md:text-[56px]">Eight ways to get dressed</h1>
      <p className="mt-5 max-w-2xl text-[16px] leading-7 text-neutral-700">
        Most people sit mainly in one of these, with a streak of a second. Each guide has the formula, the six pieces it runs on and where to buy them, new or pre-loved.
      </p>
      <Link href="/style-quiz" className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:opacity-90">Find yours: take the style quiz</Link>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {STYLE_TYPES.map((s) => {
          const a = ARCHETYPES[s.key];
          return (
            <li key={s.slug}>
              <Link href={`/style-types/${s.slug}`} className="block h-full rounded-2xl border border-neutral-200 bg-white p-6 hover:border-black">
                <div className="flex gap-1" aria-hidden>{a.palette.map((c) => <span key={c} className="h-4 w-4 rounded-full border border-neutral-200" style={{ background: c }} />)}</div>
                <p className="mt-3 font-serif text-2xl">{a.name}</p>
                <p className="mt-2 text-sm leading-6 text-neutral-700">{a.formula}</p>
                <p className="mt-2 text-xs text-neutral-500">{a.icons.map((i) => i.name).join(" · ")}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
