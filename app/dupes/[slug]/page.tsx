import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DUPES, getDupe } from "@/lib/dupes";
import { STYLE_TYPES } from "@/lib/styleTypes";
import { ARCHETYPES } from "@/lib/styleQuiz";
import { SPARTOO_DUPE, SPARTOO_SELLS_ORIGINAL, spartooUrl } from "@/lib/spartoo";

const BASE = "https://runwaytwin.com";
const APP = "https://app.runwaytwin.com";
const clk = (u: string, rid: string) => `/clk?u=${encodeURIComponent(u)}&rid=${rid}`;
const zalando = (q: string) => `https://www.zalando.nl/catalogus/?q=${encodeURIComponent(q)}`;
const vestiaire = (q: string) => `https://www.vestiairecollective.com/search/?q=${encodeURIComponent(q)}`;

export const dynamicParams = false;
export function generateStaticParams() {
  return DUPES.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = getDupe(params.slug);
  if (!d) return {};
  const url = `${BASE}/dupes/${d.slug}`;
  return {
    title: { absolute: d.title },
    description: d.description,
    alternates: { canonical: url },
    openGraph: { title: d.title, description: d.description, url, type: "article" },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const d = getDupe(params.slug);
  if (!d) notFound();
  const url = `${BASE}/dupes/${d.slug}`;
  const rid = `dupe_${d.slug.replace(/-dupe$/, "").replace(/-/g, "_")}`.slice(0, 50);
  const st = STYLE_TYPES.find((s) => s.slug === d.styleType);
  const faq = [
    { q: `Is buying a ${d.original} dupe legal?`, a: "A piece with a similar feel but its own design and its own brand is generally fine to buy. A counterfeit carrying the brand's name or logo is illegal, and a near-identical copy of a protected design can also infringe the designer's rights. Our guide to dupes and counterfeits under EU law explains where the line sits." },
    { q: `Where can I buy the real ${d.original} for less?`, a: "Pre-loved. Resale platforms such as Vestiaire Collective authenticate designer items, and prices are often well below retail, especially for pieces that have been out a few seasons." },
  ];
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Article", headline: d.title, description: d.description, mainEntityOfPage: url, author: { "@type": "Organization", name: "RunwayTwin" }, publisher: { "@type": "Organization", name: "RunwayTwin" }, datePublished: "2026-12-16" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Designer dupes", item: `${BASE}/dupes` },
      { "@type": "ListItem", position: 3, name: `${d.original} dupe`, item: url },
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const others = DUPES.filter((x) => x.slug !== d.slug);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-3xl px-5 pt-14 pb-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-neutral-500">
          <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>›</span>{" "}
          <Link href="/dupes" className="hover:underline">Designer dupes</Link> <span aria-hidden>›</span> <span>{d.original}</span>
        </nav>
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Dupe guide · {d.brand}</p>
        <h1 className="font-serif text-[34px] leading-[1.08] tracking-tight md:text-[48px]">{d.original} dupe: get the look, legally</h1>
        <p className="mt-5 text-[16px] leading-7 text-neutral-700">{d.intro}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={clk(zalando(d.lookalikeQuery), rid)} rel="nofollow sponsored" className="rounded-2xl bg-black p-5 text-white hover:opacity-90">
            <span className="block text-xs uppercase tracking-[0.2em] text-neutral-400">Route 1</span>
            <span className="mt-1 block font-semibold">Shop look-alikes at Zalando</span>
          </a>
          <a href={clk(vestiaire(d.originalQuery), rid)} rel="nofollow sponsored" className="rounded-2xl border border-black p-5 hover:bg-neutral-50">
            <span className="block text-xs uppercase tracking-[0.2em] text-neutral-500">Route 2</span>
            <span className="mt-1 block font-semibold">Find the real one pre-loved</span>
          </a>
        </div>
        {SPARTOO_DUPE[d.slug] ? (
          SPARTOO_SELLS_ORIGINAL.has(d.slug) ? (
            <div className="mt-4 rounded-2xl border border-black p-4">
              <p className="text-sm text-neutral-700">The original isn&apos;t hard to get: Spartoo stocks it.</p>
              <a href={clk(spartooUrl(SPARTOO_DUPE[d.slug], rid), rid)} rel="nofollow sponsored" className="mt-3 inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:opacity-90">Shop the {d.original} at Spartoo</a>
            </div>
          ) : (
            <p className="mt-3 text-sm text-neutral-700">
              More look-alikes:{" "}
              <a href={clk(spartooUrl(SPARTOO_DUPE[d.slug], rid), rid)} rel="nofollow sponsored" className="font-semibold underline underline-offset-2">browse at Spartoo</a>
            </p>
          )
        ) : null}
        <p className="mt-2 text-xs text-neutral-500">Shop links may earn us a commission. You pay the same price.</p>
      </section>

      <article className="mx-auto max-w-3xl px-5 pb-14">
        <h2 className="mt-8 font-serif text-2xl tracking-tight md:text-3xl">What makes the original</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-neutral-700">{d.signature.map((x) => <li key={x}>{x}</li>)}</ul>

        <h2 className="mt-10 font-serif text-2xl tracking-tight md:text-3xl">What to look for in a look-alike</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-neutral-700">{d.lookFor.map((x) => <li key={x}>{x}</li>)}</ul>

        <div className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <p className="text-sm font-semibold">Dupe, not fake</p>
          <p className="mt-1 text-sm leading-6 text-neutral-800">{d.avoid}</p>
          <Link href="/blog/dupes-vs-counterfeits-eu-law" className="mt-2 inline-block text-sm underline underline-offset-4">Dupes vs counterfeits under EU law</Link>
        </div>

        {(st || d.wornBy) && (
          <>
            <h2 className="mt-10 font-serif text-2xl tracking-tight md:text-3xl">How to wear it</h2>
            <p className="mt-4 text-[15px] leading-7 text-neutral-700">
              {d.wornBy ? <>You&apos;ll see it on {d.wornBy.join(" and ")}. </> : null}
              {st ? <>It belongs to the <Link href={`/style-types/${st.slug}`} className="underline underline-offset-4">{ARCHETYPES[st.key].name.toLowerCase()}</Link> wardrobe: {ARCHETYPES[st.key].formula.charAt(0).toLowerCase() + ARCHETYPES[st.key].formula.slice(1)}</> : null}
            </p>
          </>
        )}

        <div className="mt-10 rounded-3xl bg-[#F3EFE7] p-6">
          <p className="font-serif text-xl">Seen it on someone? Get the whole outfit.</p>
          <p className="mt-1 text-sm text-neutral-700">Upload a photo and RunwayTwin breaks down every piece at high-street, mid-range and luxury prices.</p>
          <a href={`${APP}/OutfitBreakdown`} className="mt-4 inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:opacity-90">Break down an outfit, free</a>
        </div>

        <h2 className="mt-10 font-serif text-2xl tracking-tight md:text-3xl">Questions</h2>
        <div className="mt-5 space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <summary className="cursor-pointer list-none text-[15px] font-semibold">{f.q}</summary>
              <p className="mt-3 text-sm leading-6 text-neutral-700">{f.a}</p>
            </details>
          ))}
        </div>

        <nav aria-label="More dupe guides" className="mt-12 border-t border-neutral-200 pt-6 text-sm">
          <p className="font-semibold">More dupe guides</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">{others.map((o) => <li key={o.slug}><Link href={`/dupes/${o.slug}`} className="underline underline-offset-4">{o.original} dupe</Link></li>)}</ul>
        </nav>
      </article>
    </div>
  );
}
