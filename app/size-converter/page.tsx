import type { Metadata } from "next";
import Link from "next/link";
import { BASE, breadcrumbLd } from "@/lib/seo";
import SizeConverter, { type SizeTable } from "@/components/SizeConverter";

const URL = `${BASE}/size-converter`;
const APP = "https://app.runwaytwin.com";
const TITLE = "Women's Size Converter: UK, US, EU, IT, FR | RunwayTwin";
const DESC = "Convert women's clothing and shoe sizes in one tap. UK 10 = EU 38 = US 6 = IT 42. Italian 38 is a UK 6; US XXL is about a UK 20. Checked against ASOS and Primark.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: "Women's size converter: UK, US, EU, Italian and French sizes", description: DESC, url: URL, siteName: "RunwayTwin", type: "website" },
  twitter: { card: "summary_large_image", title: "Women's size converter: UK, US, EU, IT, FR", description: DESC },
};

// Numeric conversions as published in ASOS's and Primark's women's size guides (checked Nov 2026).
// FR is EU + 2, the usual French labelling. Letter sizes are typical, not universal.
const CLOTHING: SizeTable = {
  id: "clothing",
  label: "Women's clothing",
  systems: ["UK", "EU", "US", "IT", "FR", "Letter"],
  rows: [
    ["4", "32", "0", "36", "34", "XXS"],
    ["6", "34", "2", "38", "36", "XS"],
    ["8", "36", "4", "40", "38", "S"],
    ["10", "38", "6", "42", "40", "M"],
    ["12", "40", "8", "44", "42", "M/L"],
    ["14", "42", "10", "46", "44", "L"],
    ["16", "44", "12", "48", "46", "XL"],
    ["18", "46", "14", "50", "48", "XL/XXL"],
    ["20", "48", "16", "52", "50", "XXL"],
  ],
};
const SHOES: SizeTable = {
  id: "shoes",
  label: "Women's shoes",
  systems: ["UK", "EU", "US"],
  rows: [
    ["2", "35", "4"],
    ["3", "36", "5"],
    ["4", "37", "6"],
    ["5", "38", "7"],
    ["6", "39", "8"],
    ["7", "40/41", "9"],
    ["8", "42", "10"],
  ],
};

const QUICK: [string, string][] = [
  ["UK to US (women)", "Take two off: UK 10 is US 6, UK 14 is US 10."],
  ["EU to UK", "Take 28 off: EU 38 is UK 10, EU 42 is UK 14."],
  ["Italian to UK", "Take 32 off: IT 38 is UK 6, IT 42 is UK 10."],
  ["French to EU", "Usually one step smaller: FR 38 fits like EU 36."],
  ["Shoes, UK to EU", "UK 5 is EU 38, UK 6 is EU 39. Half sizes cause most returns."],
];

const FAQ = [
  { q: "What is UK 10 in US women's size?", a: "UK 10 is a US 6, EU 38 and IT 42." },
  { q: "What is EU 38 in UK clothes?", a: "EU 38 is usually a UK 10 and a US 6." },
  { q: "What is Italian size 38 in UK?", a: "Italian 38 is usually a UK 6, EU 34 and US 2. Italian sizes run four numbers above EU sizes." },
  { q: "Is French sizing the same as EU sizing?", a: "Not quite. French labels usually run one step (two numbers) above EU sizes, so FR 38 fits like EU 36." },
  { q: "What is US small in UK size?", a: "A women's US S is usually US 4, which is UK 8 and EU 36." },
  { q: "What is US XXL in UK size?", a: "In women's clothing, US XXL is around UK 20 (US 16, EU 48). Letter sizes vary most between brands." },
  { q: "What is EU 38 in UK shoe size?", a: "In women's shoes, EU 38 is usually UK 5 and US 7." },
  { q: "Why is my size different in every shop?", a: "Each brand cuts to its own fit model, some have drifted sizes larger over time, and fabric changes fit. Compare your measurements in centimetres with the brand's own chart, and note your size per brand once you know it." },
];

function Table({ t }: { t: SizeTable }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
      <table className="w-full min-w-[420px] text-left text-[15px]">
        <thead className="bg-[#FAF9F6] text-[12px] uppercase tracking-[0.12em] text-neutral-500">
          <tr>{t.systems.map((s) => <th key={s} className="px-4 py-3 font-semibold">{s}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-neutral-200">
          {t.rows.map((r) => <tr key={r.join()}>{r.map((v, i) => <td key={i} className={`px-4 py-2.5 ${i === 0 ? "font-medium" : "text-neutral-700"}`}>{v}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbLd([{ name: "Home", url: BASE }, { name: "Size converter", url: URL }]),
            { "@context": "https://schema.org", "@type": "WebApplication", name: "RunwayTwin women's size converter", url: URL, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } },
            { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          ]),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-neutral-500"><Link href="/" className="hover:underline">Home</Link> <span aria-hidden>›</span> Size converter</nav>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Free tool</p>
      <h1 className="font-serif text-[36px] leading-[1.08] tracking-tight md:text-[48px]">Women&rsquo;s size converter: UK, US, EU, Italian and French</h1>
      <p className="mt-5 text-[17px] leading-8 text-neutral-800">
        Pick the size you know. Every other system appears at once. The numbers match the size guides ASOS and Primark publish, so they line up with what the shops actually sell.
      </p>

      <div className="mt-8"><SizeConverter tables={[CLOTHING, SHOES]} /></div>

      <section className="mt-12">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">The rules of thumb</h2>
        <dl className="mt-4 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
          {QUICK.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[180px_1fr]"><dt className="font-medium">{k}</dt><dd className="text-neutral-700">{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">Women&rsquo;s clothing size chart</h2>
        <Table t={CLOTHING} />
        <p className="mt-2 text-[13px] text-neutral-500">UK, EU, US and IT as published in ASOS&rsquo;s and Primark&rsquo;s women&rsquo;s size guides. FR follows the usual French labelling (EU + 2). Letter sizes are typical; they vary most between brands.</p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">Women&rsquo;s shoe size chart</h2>
        <Table t={SHOES} />
        <p className="mt-2 text-[13px] text-neutral-500">As published in Primark&rsquo;s women&rsquo;s size guide. Shoe sizes vary with the last; check half sizes on the brand&rsquo;s own chart.</p>
      </section>

      <section className="mt-12 rounded-2xl bg-black px-6 py-7 text-white">
        <h2 className="font-serif text-2xl tracking-tight">Your size, next to every piece you shop</h2>
        <p className="mt-2 text-[15px] leading-7 text-white/80">Save your sizes once, plus the brands where you size up or down. RunwayTwin shows the right size next to every piece of a look you break down.</p>
        <a href={`${APP}/Passport`} className="mt-5 inline-block rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-black">Save my sizes, free</a>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">Questions</h2>
        <div className="mt-4 divide-y divide-neutral-200">
          {FAQ.map((f) => (
            <div key={f.q} className="py-4"><h3 className="font-medium">{f.q}</h3><p className="mt-1 text-[15px] leading-7 text-neutral-700">{f.a}</p></div>
          ))}
        </div>
        <p className="mt-6 text-[15px]">Why sizes drift between brands, in more depth: <Link href="/blog/clothing-size-conversion-eu-uk-us" className="underline underline-offset-4">EU, UK, US and Italian clothing sizes</Link>.</p>
      </section>
    </main>
  );
}
