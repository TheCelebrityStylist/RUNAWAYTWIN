/* Style quiz: 7 questions, scored against the 8 archetypes from the archetypes guide
   (/blog/celebrity-style-archetypes-guide). Runs entirely in the browser: no AI, no account, no cost. */

export type ArchetypeKey =
  | "offduty"
  | "quiet"
  | "archive"
  | "sculpted"
  | "street"
  | "retro"
  | "parisian"
  | "tailoring";

export type Archetype = {
  key: ArchetypeKey;
  name: string;
  formula: string;
  icons: { name: string; slug?: string }[];
  start: string; // first piece to buy
  startQuery: string; // shop search
  palette: string[];
};

export const ARCHETYPES: Record<ArchetypeKey, Archetype> = {
  offduty: {
    key: "offduty",
    name: "Off-duty model",
    formula: "Oversized outerwear over a close-fitting base, relaxed denim, a polished shoe.",
    icons: [{ name: "Hailey Bieber", slug: "hailey-bieber" }, { name: "Kendall Jenner", slug: "kendall-jenner" }, { name: "Gigi Hadid" }],
    start: "An oversized blazer in black or grey, one size up",
    startQuery: "oversized blazer",
    palette: ["#1A1A1A", "#6B6B6B", "#C8C2B8", "#3B4A63"],
  },
  quiet: {
    key: "quiet",
    name: "Quiet luxury",
    formula: "Soft neutrals, excellent fabric, no logos, nothing tight.",
    icons: [{ name: "Sofia Richie", slug: "sofia-richie" }, { name: "Carolyn Bessette-Kennedy" }, { name: "Rosie Huntington-Whiteley" }],
    start: "A cashmere crewneck in camel or cream",
    startQuery: "cashmere crewneck camel",
    palette: ["#EDE6DA", "#C9A97A", "#8C7A63", "#2F2A26"],
  },
  archive: {
    key: "archive",
    name: "Archive cool",
    formula: "Vintage and archival pieces, low-slung trousers, small sunglasses, something slightly off.",
    icons: [{ name: "Bella Hadid", slug: "bella-hadid" }, { name: "Lily-Rose Depp" }, { name: "A$AP Rocky" }],
    start: "A worn-in vintage leather jacket",
    startQuery: "vintage leather jacket",
    palette: ["#3A2A20", "#7A5C45", "#A8A29A", "#141414"],
  },
  sculpted: {
    key: "sculpted",
    name: "Sculpted glamour",
    formula: "Structured shoulders, liquid fabrics, one dramatic line.",
    icons: [{ name: "Zendaya", slug: "zendaya" }, { name: "Anya Taylor-Joy" }, { name: "Margot Robbie" }],
    start: "A strong-shouldered blazer, worn closed",
    startQuery: "structured shoulder blazer",
    palette: ["#5B1A1A", "#C7A36B", "#111111", "#E8DCCB"],
  },
  street: {
    key: "street",
    name: "Street luxe",
    formula: "Volume, sportswear mixed with luxury, heels with hoodies.",
    icons: [{ name: "Rihanna", slug: "rihanna" }, { name: "Kim Kardashian" }, { name: "Pharrell Williams" }],
    start: "An oversized coat that goes past the knee",
    startQuery: "oversized long coat",
    palette: ["#111111", "#4A4A4A", "#8B6B4A", "#D9D2C5"],
  },
  retro: {
    key: "retro",
    name: "Retro pop",
    formula: "Mini lengths, corsetry, colour, a 60s or 90s reference worn with full commitment.",
    icons: [{ name: "Dua Lipa", slug: "dua-lipa" }, { name: "Sabrina Carpenter", slug: "sabrina-carpenter" }, { name: "Taylor Swift", slug: "taylor-swift" }],
    start: "A structured mini skirt or a corset top",
    startQuery: "corset top",
    palette: ["#E86A92", "#F2C14E", "#2E4A8B", "#F5EFE6"],
  },
  parisian: {
    key: "parisian",
    name: "Parisian ease",
    formula: "Slightly undone, feminine, one good jacket, flat shoes.",
    icons: [{ name: "Jeanne Damas" }, { name: "Alexa Chung" }, { name: "Matilda Djerf" }],
    start: "A navy or tweed jacket and ballet flats",
    startQuery: "tweed jacket",
    palette: ["#1F2A44", "#F3EDE3", "#B5462F", "#8C8C7A"],
  },
  tailoring: {
    key: "tailoring",
    name: "Classic tailoring",
    formula: "Suits worn easily, long coats, the right trouser break.",
    icons: [{ name: "Victoria Beckham" }, { name: "Kate Middleton" }, { name: "Paul Mescal" }],
    start: "A long tailored coat",
    startQuery: "long tailored wool coat",
    palette: ["#2B2B2B", "#5A6270", "#B9AE9C", "#F1ECE4"],
  },
};

export type Question = { q: string; options: { label: string; score: Partial<Record<ArchetypeKey, number>> }[] };

export const QUESTIONS: Question[] = [
  {
    q: "It's Saturday and you have nowhere to be. What do you put on?",
    options: [
      { label: "Big jumper, baggy jeans, good loafers", score: { offduty: 2, quiet: 1 } },
      { label: "Something vintage I found ages ago", score: { archive: 2, parisian: 1 } },
      { label: "A tracksuit, but a nice one, with heels if I go out", score: { street: 2 } },
      { label: "A short dress and boots", score: { retro: 2, parisian: 1 } },
    ],
  },
  {
    q: "Pick the jacket you'd keep for ten years.",
    options: [
      { label: "Oversized black blazer", score: { offduty: 2, sculpted: 1 } },
      { label: "Camel coat, no visible logo", score: { quiet: 2, tailoring: 1 } },
      { label: "Worn-in leather jacket", score: { archive: 2, offduty: 1 } },
      { label: "Navy tweed jacket", score: { parisian: 2, tailoring: 1 } },
    ],
  },
  {
    q: "Which colours fill most of your wardrobe?",
    options: [
      { label: "Cream, camel, grey, navy", score: { quiet: 2, tailoring: 1 } },
      { label: "Black, mostly black", score: { street: 1, offduty: 1, sculpted: 1 } },
      { label: "Washed browns and faded colours", score: { archive: 2 } },
      { label: "Pink, red, anything bright", score: { retro: 2 } },
    ],
  },
  {
    q: "What fit do you reach for?",
    options: [
      { label: "Big on top, close below", score: { offduty: 2 } },
      { label: "Relaxed and long, nothing tight", score: { quiet: 2, parisian: 1 } },
      { label: "Sharp shoulders and a defined waist", score: { sculpted: 2, tailoring: 1 } },
      { label: "Oversized everywhere", score: { street: 2 } },
    ],
  },
  {
    q: "And on your feet?",
    options: [
      { label: "Loafers", score: { offduty: 1, quiet: 1, tailoring: 1 } },
      { label: "Ballet flats", score: { parisian: 2, quiet: 1 } },
      { label: "Pointed heels", score: { sculpted: 2, street: 1 } },
      { label: "Platforms or cowboy boots", score: { retro: 1, archive: 1 } },
    ],
  },
  {
    q: "A big night out. What's the plan?",
    options: [
      { label: "One dramatic dress, nothing else needed", score: { sculpted: 2 } },
      { label: "A suit, worn like it's easy", score: { tailoring: 2, offduty: 1 } },
      { label: "Mini length, sparkle, full commitment", score: { retro: 2 } },
      { label: "Hoodie, heels and a statement coat", score: { street: 2 } },
    ],
  },
  {
    q: "Logos?",
    options: [
      { label: "Never. If you know, you know", score: { quiet: 2, tailoring: 1 } },
      { label: "Only if it's old and rare", score: { archive: 2 } },
      { label: "Yes, the bigger the better", score: { street: 2 } },
      { label: "I don't think about it", score: { parisian: 1, offduty: 1 } },
    ],
  },
];

// Tie-break order: the archetypes most people searching "style quiz" identify with come first.
const ORDER: ArchetypeKey[] = ["offduty", "quiet", "parisian", "sculpted", "retro", "street", "archive", "tailoring"];

export function scoreQuiz(answers: number[]): { top: ArchetypeKey; runnerUp: ArchetypeKey; pct: number } {
  const total: Record<ArchetypeKey, number> = { offduty: 0, quiet: 0, archive: 0, sculpted: 0, street: 0, retro: 0, parisian: 0, tailoring: 0 };
  answers.forEach((a, i) => {
    const s = QUESTIONS[i]?.options[a]?.score || {};
    for (const [k, v] of Object.entries(s)) total[k as ArchetypeKey] += v || 0;
  });
  const ranked = [...ORDER].sort((a, b) => total[b] - total[a]);
  const sum = Object.values(total).reduce((x, y) => x + y, 0) || 1;
  return { top: ranked[0], runnerUp: ranked[1], pct: Math.round((total[ranked[0]] / sum) * 100) };
}
