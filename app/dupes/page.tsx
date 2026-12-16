import Link from "next/link";
import type { Metadata } from "next";
import { DUPES } from "@/lib/dupes";

const URL_ = "https://runwaytwin.com/dupes";
const TITLE = "Designer Dupes: The Row, Alaïa, Loewe, Bottega and More (Legal Look-Alikes)";
const DESC = "Dupe guides for the most-wanted designer pieces: what makes each original, what to look for in a legal look-alike, and where to find the real thing pre-loved.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL_ },
  openGraph: { title: TITLE, description: DESC, url: URL_, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
};

const GROUPS: [string, string][] = [["bag", "Bags"], ["shoes", "Shoes"], ["sunglasses", "Sunglasses"], ["jeans", "Denim"]];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-14 pb-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-neutral-500">
        <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>›</span> <span>Designer dupes</span>
      </nav>
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Designer dupes</p>
      <h1 className="font-serif text-[40px] leading-[1.05] tracking-tight md:text-[56px]">The look, not the logo</h1>
      <p className="mt-5 max-w-2xl text-[16px] leading-7 text-neutral-700">
        For each piece: what makes the original recognisable, what to look for in a look-alike, where the legal line sits,
        and how to find the real one pre-loved.
      </p>
      {GROUPS.map(([cat, label]) => {
        const list = DUPES.filter((d) => d.category === cat);
        if (!list.length) return null;
        return (
          <section key={cat} className="mt-10">
            <h2 className="font-serif text-2xl">{label}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {list.map((d) => (
                <li key={d.slug}>
                  <Link href={`/dupes/${d.slug}`} className="block h-full rounded-2xl border border-neutral-200 bg-white p-5 hover:border-black">
                    <p className="font-semibold">{d.original} dupe</p>
                    <p className="mt-1 text-sm leading-6 text-neutral-600">{d.signature[0]}.</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p className="mt-10 text-sm text-neutral-600">
        Not sure where the line between a dupe and a fake sits? <Link href="/blog/dupes-vs-counterfeits-eu-law" className="underline underline-offset-4">Read the EU law guide</Link>.
      </p>
    </div>
  );
}
