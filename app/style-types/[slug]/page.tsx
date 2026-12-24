import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { STYLE_TYPES, getStyleType } from "@/lib/styleTypes";
import { ARCHETYPES } from "@/lib/styleQuiz";
import { DUPES } from "@/lib/dupes";
import { SPARTOO_PIECE, spartooUrl } from "@/lib/spartoo";

const BASE = "https://runwaytwin.com";
const APP = "https://app.runwaytwin.com";
const clk = (u: string, rid: string) => `/clk?u=${encodeURIComponent(u)}&rid=${rid}`;
const zalando = (q: string) => `https://www.zalando.nl/catalogus/?q=${encodeURIComponent(q)}`;
const vestiaire = (q: string) => `https://www.vestiairecollective.com/search/?q=${encodeURIComponent(q)}`;

export const dynamicParams = false;
export function generateStaticParams() {
  return STYLE_TYPES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getStyleType(params.slug);
  if (!s) return {};
  const url = `${BASE}/style-types/${s.slug}`;
  return {
    title: { absolute: s.title },
    description: s.description,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.description, url, type: "article" },
    twitter: { card: "summary_large_image", title: s.title, description: s.description },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const s = getStyleType(params.slug);
  if (!s) notFound();
  const a = ARCHETYPES[s.key];
  const url = `${BASE}/style-types/${s.slug}`;
  const rid = `type_${s.key}`;
  const others = STYLE_TYPES.filter((x) => x.slug !== s.slug);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Article", headline: s.h1, description: s.description, mainEntityOfPage: url, author: { "@type": "Organization", name: "RunwayTwin" }, publisher: { "@type": "Organization", name: "RunwayTwin" }, datePublished: "2026-12-16" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Style types", item: `${BASE}/style-types` },
      { "@type": "ListItem", position: 3, name: a.name, item: url },
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-3xl px-5 pt-14 pb-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-neutral-500">
          <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>›</span>{" "}
          <Link href="/style-types" className="hover:underline">Style types</Link> <span aria-hidden>›</span> <span>{a.name}</span>
        </nav>
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Style type · {a.name}</p>
        <h1 className="font-serif text-[36px] leading-[1.08] tracking-tight md:text-[50px]">{s.h1}</h1>
        <div className="mt-5 flex gap-1.5" aria-hidden>
          {a.palette.map((c) => <span key={c} className="h-6 w-6 rounded-full border border-neutral-200" style={{ background: c }} />)}
        </div>
        {s.intro.map((p, i) => <p key={i} className="mt-5 text-[16px] leading-7 text-neutral-700">{p}</p>)}
        <div className="mt-6 rounded-2xl bg-[#F3EFE7] p-5">
          <p className="text-sm font-semibold">The formula</p>
          <p className="mt-1 text-[15px] text-neutral-800">{a.formula}</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 pb-14">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">The 6 pieces it's built on</h2>
        <ol className="mt-5 space-y-3">
          {s.pieces.map((p, i) => (
            <li key={p.name} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="font-semibold">{i + 1}. {p.name}</p>
              <p className="mt-1 text-sm leading-6 text-neutral-700">{p.lookFor}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={clk(zalando(p.query), rid)} rel="nofollow sponsored" className="rounded-full border border-black px-3.5 py-1.5 text-xs font-semibold hover:bg-black hover:text-white">Shop new at Zalando</a>
                <a href={clk(vestiaire(p.query), rid)} rel="nofollow sponsored" className="rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-semibold hover:bg-neutral-50">Shop pre-loved</a>
                {SPARTOO_PIECE[p.name] ? (
                  <a href={clk(spartooUrl(SPARTOO_PIECE[p.name], rid), rid)} rel="nofollow sponsored" className="rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-semibold hover:bg-neutral-50">Shop at Spartoo</a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-neutral-500">Shop links may earn us a commission. You pay the same price.</p>

        <h2 className="mt-12 font-serif text-2xl tracking-tight md:text-3xl">At a glance</h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {[["Colours", s.colours], ["Fabrics", s.fabrics], ["Silhouette", s.silhouette], ["Shoes", s.shoes]].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">{k}</dt>
              <dd className="mt-2 text-sm leading-6 text-neutral-800">{v}</dd>
            </div>
          ))}
        </dl>

        {DUPES.some((d) => d.styleType === s.slug) && (
          <>
            <h2 className="mt-12 font-serif text-2xl tracking-tight md:text-3xl">The designer pieces, for less</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {DUPES.filter((d) => d.styleType === s.slug).map((d) => (
                <li key={d.slug}>
                  <Link href={`/dupes/${d.slug}`} className="block rounded-2xl border border-neutral-200 bg-white p-4 hover:border-black">
                    <span className="block font-semibold">{d.original} dupe</span>
                    <span className="mt-1 block text-sm text-neutral-600">Look-alikes new, or the real one pre-loved</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2 className="mt-12 font-serif text-2xl tracking-tight md:text-3xl">Who dresses this way</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {a.icons.map((i) => (
            <li key={i.name}>
              {i.slug
                ? <Link href={`/style/${i.slug}`} className="inline-block rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-sm hover:bg-neutral-50">{i.name} outfits</Link>
                : <span className="inline-block rounded-full border border-neutral-200 px-3 py-1.5 text-sm text-neutral-600">{i.name}</span>}
            </li>
          ))}
        </ul>

        <h2 className="mt-12 font-serif text-2xl tracking-tight md:text-3xl">On a budget</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-neutral-700">
          {s.budget.map((b) => <li key={b}>{b}</li>)}
        </ul>

        <h2 className="mt-12 font-serif text-2xl tracking-tight md:text-3xl">What gives it away</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-neutral-700">
          {s.mistakes.map((b) => <li key={b}>{b}</li>)}
        </ul>

        <div className="mt-12 rounded-3xl bg-black p-8 text-white">
          <p className="font-serif text-2xl">Get a full {a.name.toLowerCase()} outfit for your budget</p>
          <p className="mt-2 text-sm text-neutral-300">Pick the occasion and budget. Every piece comes with shop links at three price levels.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`${APP}/OutfitGenerator`} className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-90">Generate my outfit</a>
            <Link href="/style-quiz" className="inline-flex rounded-full border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10">Not sure this is you? Take the quiz</Link>
          </div>
        </div>

        <h2 className="mt-12 font-serif text-2xl tracking-tight md:text-3xl">Questions</h2>
        <div className="mt-5 space-y-3">
          {s.faq.map((f) => (
            <details key={f.q} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <summary className="cursor-pointer list-none text-[15px] font-semibold">{f.q}</summary>
              <p className="mt-3 text-sm leading-6 text-neutral-700">{f.a}</p>
            </details>
          ))}
        </div>

        <nav aria-label="Other style types" className="mt-12 border-t border-neutral-200 pt-6 text-sm">
          <p className="font-semibold">The other style types</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {others.map((o) => <li key={o.slug}><Link href={`/style-types/${o.slug}`} className="underline underline-offset-4">{ARCHETYPES[o.key].name}</Link></li>)}
          </ul>
          <p className="mt-4"><Link href="/blog/celebrity-style-archetypes-guide" className="underline underline-offset-4">How the eight types were defined</Link></p>
        </nav>
      </article>
    </div>
  );
}
