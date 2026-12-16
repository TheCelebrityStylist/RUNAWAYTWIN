import Link from "next/link";
import type { Metadata } from "next";
import StyleQuiz from "@/components/StyleQuiz";
import { ARCHETYPES } from "@/lib/styleQuiz";
import { styleTypeFor } from "@/lib/styleTypes";

const BASE = "https://runwaytwin.com";
const URL_ = `${BASE}/style-quiz`;
const TITLE = "Style Quiz: What's My Fashion Style? 7 Questions, Free";
const DESC =
  "Seven quick questions about what you actually wear. Get your style type, the celebrities who dress the same way, and the one piece to buy first. No sign-up, instant result.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL_ },
  openGraph: { title: TITLE, description: DESC, url: URL_, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const FAQ = [
  { q: "How does the style quiz work?", a: "Each answer adds points to one or more of eight style types. The type with the most points is your main style, the second is the streak you add to it. It runs in your browser, so nothing is stored." },
  { q: "Is it free?", a: "Yes. No account, no email, and the result shows straight away." },
  { q: "What are the eight style types?", a: "Off-duty model, quiet luxury, archive cool, sculpted glamour, street luxe, retro pop, Parisian ease and classic tailoring. They are the patterns that come back again and again in the most-copied celebrity wardrobes." },
  { q: "Can I check my style from a photo instead?", a: "Yes. RunwayTwin's Style Twin reads a mirror selfie of your outfit and tells you which of 40 icons it is closest to. It looks at the clothes, never your face." },
];

export default function Page() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: "RunwayTwin Style Quiz", url: URL_, applicationCategory: "LifestyleApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE }, { "@type": "ListItem", position: 2, name: "Style quiz", item: URL_ }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto max-w-3xl px-5 pt-14 pb-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-neutral-500">
          <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>›</span> <span>Style quiz</span>
        </nav>
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Style quiz</p>
        <h1 className="font-serif text-[40px] leading-[1.05] tracking-tight md:text-[56px]">What&apos;s your style?</h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-7 text-neutral-700">
          Seven questions about what you actually wear, not what you&apos;d order for breakfast. You get your style type, who else
          dresses that way, and the one piece worth buying first.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-12">
        <StyleQuiz />
        <p className="mt-3 text-xs text-neutral-500">No sign-up. Your answers stay in your browser.</p>
      </section>

      <article className="mx-auto max-w-3xl px-5 pb-14">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">The eight style types</h2>
        <p className="mt-4 text-[15px] leading-7 text-neutral-700">
          Look at enough celebrity wardrobes and the same eight patterns keep coming back. Most people sit mainly in one,
          with a streak of a second.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {Object.values(ARCHETYPES).map((a) => (
            <li key={a.key} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <Link href={`/style-types/${styleTypeFor(a.key).slug}`} className="font-semibold underline underline-offset-4">{a.name}</Link>
              <p className="mt-1 text-sm leading-6 text-neutral-700">{a.formula}</p>
              <p className="mt-2 text-xs text-neutral-500">{a.icons.map((i) => i.name).join(" · ")}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] leading-7 text-neutral-700">
          The full breakdown, with fabrics, silhouettes and shoes for each type, is in{" "}
          <Link href="/blog/celebrity-style-archetypes-guide" className="underline underline-offset-4">the style archetypes guide</Link>.
        </p>

        <h2 className="mt-12 font-serif text-2xl tracking-tight md:text-3xl">Questions</h2>
        <div className="mt-5 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <summary className="cursor-pointer list-none text-[15px] font-semibold">{f.q}</summary>
              <p className="mt-3 text-sm leading-6 text-neutral-700">{f.a}</p>
            </details>
          ))}
        </div>

        <nav aria-label="Related" className="mt-12 border-t border-neutral-200 pt-6 text-sm">
          <p className="font-semibold">Also on RunwayTwin</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            <li><Link href="/what-celebrity-do-i-dress-like" className="underline underline-offset-4">What celebrity do I dress like?</Link></li>
            <li><Link href="/outfit-generator" className="underline underline-offset-4">Outfit generator</Link></li>
            <li><Link href="/celebrity-outfit-finder" className="underline underline-offset-4">Celebrity outfit finder</Link></li>
            <li><Link href="/style" className="underline underline-offset-4">Celebrity style guides</Link></li>
          </ul>
        </nav>
      </article>
    </div>
  );
}
