"use client";

import { useState } from "react";
import Link from "next/link";
import { ARCHETYPES, QUESTIONS, scoreQuiz } from "@/lib/styleQuiz";
import { styleTypeFor } from "@/lib/styleTypes";

const APP = "https://app.runwaytwin.com";
const shop = (q: string) =>
  `/clk?u=${encodeURIComponent(`https://www.zalando.nl/catalogus/?q=${encodeURIComponent(q)}`)}&rid=style_quiz`;

export default function StyleQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const step = answers.length;
  const done = step >= QUESTIONS.length;

  if (done) {
    const { top, runnerUp } = scoreQuiz(answers);
    const a = ARCHETYPES[top];
    const b = ARCHETYPES[runnerUp];
    return (
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8" aria-live="polite">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[hsl(27_65%_42%)]">Your style</p>
        <h2 className="mt-2 font-serif text-4xl tracking-tight">{a.name}</h2>
        <div className="mt-4 flex gap-1.5" aria-hidden>
          {a.palette.map((c) => (
            <span key={c} className="h-6 w-6 rounded-full border border-neutral-200" style={{ background: c }} />
          ))}
        </div>
        <p className="mt-4 text-[15px] leading-7 text-neutral-700">{a.formula}</p>
        <p className="mt-3 text-[15px] leading-7 text-neutral-700">
          Dressed this way:{" "}
          {a.icons.map((i, n) => (
            <span key={i.name}>
              {i.slug ? <Link href={`/style/${i.slug}`} className="underline underline-offset-4">{i.name}</Link> : i.name}
              {n < a.icons.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
        <p className="mt-3 text-[15px] leading-7 text-neutral-700">
          With a streak of <strong>{b.name.toLowerCase()}</strong>.
        </p>

        <div className="mt-6 rounded-2xl bg-[#F3EFE7] p-5">
          <p className="text-sm font-semibold">The one piece to start with</p>
          <p className="mt-1 text-[15px] text-neutral-700">{a.start}.</p>
          <a href={shop(a.startQuery)} rel="nofollow sponsored" className="mt-3 inline-flex rounded-full border border-black px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white">
            Shop it at Zalando
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/style-types/${styleTypeFor(top).slug}`} className="inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
            Your full {a.name.toLowerCase()} guide
          </Link>
          <a href={`${APP}/OutfitGenerator`} className="inline-flex rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold hover:bg-neutral-50">
            Build an outfit in this style
          </a>
          <a href={`${APP}/StyleTwin`} className="inline-flex rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold hover:bg-neutral-50">
            Check it against a photo of your outfit
          </a>
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <button
            type="button"
            className="underline underline-offset-4"
            onClick={async () => {
              const text = `My style is ${a.name}. What's yours?`;
              try {
                const link = `https://runwaytwin.com/style-types/${styleTypeFor(top).slug}`;
                if (navigator.share) { await navigator.share({ title: text, text, url: link }); return; }
                await navigator.clipboard.writeText(`${text} ${link}`);
                setCopied(true);
              } catch { /* share sheet closed */ }
            }}
          >
            {copied ? "Link copied" : "Share your result"}
          </button>
          <button type="button" onClick={() => { setAnswers([]); setCopied(false); }} className="underline underline-offset-4">Take it again</button>
          <Link href="/blog/celebrity-style-archetypes-guide" className="underline underline-offset-4">All 8 style types explained</Link>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[step];
  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8">
      <div className="flex items-center justify-between text-xs text-neutral-500">
        <span>Question {step + 1} of {QUESTIONS.length}</span>
        {step > 0 && (
          <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="underline underline-offset-4">Back</button>
        )}
      </div>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-neutral-200" aria-hidden>
        <div className="h-full bg-black transition-all" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
      </div>
      <h2 className="mt-6 font-serif text-2xl tracking-tight md:text-3xl">{q.q}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {q.options.map((o, i) => (
          <button
            key={o.label}
            type="button"
            onClick={() => setAnswers([...answers, i])}
            className="rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-4 text-left text-[15px] hover:border-black"
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
