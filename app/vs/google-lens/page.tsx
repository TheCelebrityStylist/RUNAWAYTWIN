import type { Metadata } from "next";
import Link from "next/link";
import { BASE, breadcrumbLd } from "@/lib/seo";

const URL = `${BASE}/vs/google-lens`;
const TITLE = "Google Lens vs RunwayTwin for Outfits | RunwayTwin";
const DESC = "Google Lens finds one item. RunwayTwin finds the whole look at your budget, counts what you own as €0 and keeps searching in your size. Honest comparison.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: "Google Lens vs RunwayTwin: which to use for outfits", description: DESC, url: URL, siteName: "RunwayTwin", type: "article" },
  twitter: { card: "summary_large_image", title: "Google Lens vs RunwayTwin for outfits", description: DESC },
};

const ROWS: [string, string, string][] = [
  ["Price", "Free", "Free for 3 looks a month; Pro €9.99/month or €79/year incl. VAT"],
  ["Finds one item from a photo", "Yes, and very well", "Yes"],
  ["Finds every piece of an outfit at once", "You select items one by one", "Yes: the whole outfit as one look"],
  ["Price levels", "Whatever the matches cost", "Each piece at high-street, mid-range and original prices"],
  ["Works to your budget", "No", "Twin Score: how much of the look your budget buys"],
  ["Uses your wardrobe", "No", "Pieces you already own count as €0"],
  ["When it's sold out", "Search again later", "A Hunt checks EU shops daily in your size and emails you"],
  ["Celebrity looks", "Only if you have a photo", "Drop Radar breaks down new red-carpet and street-style looks daily, with designer credits from fashion press"],
  ["Shops", "Worldwide, often US-only", "Shops that deliver to the EU"],
  ["Counterfeit risk on marketplaces", "Not filtered", "Designer-named listings far below the real price are left out"],
];

const LENS_BETTER = [
  "You want one exact product and it is still sold: Lens searches far more shops than we do.",
  "Non-fashion items: furniture, plants, landmarks, text. RunwayTwin only does clothes and accessories.",
  "You want zero sign-up. Lens is built into your phone; RunwayTwin needs a free account after your first look.",
];

const FAQ = [
  { q: "Is RunwayTwin a Google Lens alternative for clothes?", a: "For whole outfits, yes. Lens finds items that look like one thing in your photo. RunwayTwin breaks down every piece, prices each one at three levels and works out how much of the look your budget buys." },
  { q: "Can I use both?", a: "Yes, and we'd recommend it. Use Lens to chase one exact item. Use RunwayTwin when you want the look, at a price you choose, from shops that deliver to the EU." },
  { q: "Does RunwayTwin recognise faces like image search can?", a: "No. RunwayTwin identifies clothes and accessories, never people. Celebrity looks come from fashion press coverage, not face recognition." },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbLd([{ name: "Home", url: BASE }, { name: "Google Lens vs RunwayTwin", url: URL }]),
            { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          ]),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-neutral-500"><Link href="/" className="hover:underline">Home</Link> <span aria-hidden>›</span> Google Lens vs RunwayTwin</nav>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Honest comparison</p>
      <h1 className="font-serif text-[36px] leading-[1.08] tracking-tight md:text-[48px]">Google Lens finds the item. RunwayTwin finds the look, at your price.</h1>
      <p className="mt-5 text-[17px] leading-8 text-neutral-800">
        Google Lens is the best free tool there is for &ldquo;where can I buy this exact thing&rdquo;. If that is your question, use it.
        Most people screenshotting a celebrity outfit are asking something else: how do I get this look, for what I can spend, without buying things I already own?
        That is the question RunwayTwin answers.
      </p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[560px] text-left text-[14px]">
          <thead className="bg-[#FAF9F6] text-[12px] uppercase tracking-[0.12em] text-neutral-500">
            <tr><th className="px-4 py-3 font-semibold"> </th><th className="px-4 py-3 font-semibold">Google Lens</th><th className="px-4 py-3 font-semibold text-black">RunwayTwin</th></tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {ROWS.map(([k, a, b]) => (
              <tr key={k}><th scope="row" className="px-4 py-3 align-top font-medium text-neutral-800">{k}</th><td className="px-4 py-3 align-top text-neutral-600">{a}</td><td className="px-4 py-3 align-top font-medium">{b}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-10">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">Where Google Lens is better</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-neutral-700">{LENS_BETTER.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">Where RunwayTwin is better</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-7 text-neutral-700">
          <p><b>The whole look, priced to your budget.</b> Every piece comes at three levels. The Twin Score works out the best value point, for example 84% of the look for €212 when the originals cost €3,900, and the Budget Dial lets you set your own number.</p>
          <p><b>Your wardrobe counts.</b> Snap your closet once and every look shows what you already own. Those pieces cost €0, so your budget only goes to what&apos;s missing.</p>
          <p><b>It keeps looking.</b> Sold out or over budget? Start a Hunt with your size and maximum price. RunwayTwin checks EU shops and pre-loved listings every day and emails you when something clears your match threshold.</p>
          <p><b>New celebrity looks, already done.</b> <Link href="/looks" className="underline underline-offset-4">Drop Radar</Link> breaks down the most-covered red-carpet and street-style looks twice a day, with designer credits from fashion press and the sources linked.</p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">Questions</h2>
        <div className="mt-4 space-y-3">
          {FAQ.map((f) => (
            <div key={f.q} className="rounded-2xl border border-neutral-200 bg-white p-5">
              <h3 className="text-[15px] font-semibold">{f.q}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href="https://app.runwaytwin.com/OutfitBreakdown" className="inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:opacity-90">Try it with a photo</a>
        <Link href="/looks" className="inline-flex rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold hover:bg-neutral-50">See this week&apos;s looks</Link>
      </div>
      <p className="mt-6 text-xs text-neutral-500">Google Lens is a trademark of Google LLC. RunwayTwin is not affiliated with Google. Comparison as of November 2026.</p>
    </main>
  );
}
