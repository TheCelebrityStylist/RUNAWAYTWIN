/* Style-type guides (/style-types/<slug>): one page per archetype from the style quiz.
   Shop buttons search real retailers through /clk. Plain, factual styling advice — no invented stats. */
import type { ArchetypeKey } from "@/lib/styleQuiz";

export type StylePiece = { name: string; lookFor: string; query: string };
export type StyleType = {
  key: ArchetypeKey;
  slug: string;
  title: string; // <title>
  description: string;
  h1: string;
  intro: string[];
  colours: string;
  fabrics: string;
  silhouette: string;
  shoes: string;
  pieces: StylePiece[];
  budget: string[];
  mistakes: string[];
  faq: { q: string; a: string }[];
};

export const STYLE_TYPES: StyleType[] = [
  {
    key: "quiet",
    slug: "quiet-luxury",
    title: "Quiet Luxury Outfits: The Formula, 6 Key Pieces and Where to Buy Them",
    description:
      "Quiet luxury is fabric, fit and restraint instead of logos. The formula, the six pieces it's built on, the colours, and how to get the look on a high-street budget.",
    h1: "Quiet luxury: how to dress like money without showing any",
    intro: [
      "Quiet luxury is what happens when the clothes do the talking and the labels don't. Soft neutrals, very good fabric, nothing tight and nothing that needs a logo to explain itself.",
      "It is less a trend than a way of buying: fewer pieces, better materials, shapes that won't date. The people most associated with it, from Sofia Richie to Carolyn Bessette-Kennedy, wear variations of the same dozen things for years.",
    ],
    colours: "Cream, camel, oatmeal, grey, navy, chocolate. Black sparingly. One colour family per outfit.",
    fabrics: "Cashmere, merino, wool, silk, crisp cotton poplin, suede.",
    silhouette: "Relaxed and long. Trousers full length, knits slightly loose, nothing cropped or clingy.",
    shoes: "Loafers, ballet flats, simple slingbacks, suede boots.",
    pieces: [
      { name: "Cashmere crewneck", lookFor: "Fine gauge, slightly relaxed, in camel, cream or grey. Check the label: 100% cashmere or a high-wool blend, not acrylic.", query: "cashmere crewneck" },
      { name: "Tailored wide trousers", lookFor: "High waist, pleat or pressed crease, full length so they skim the shoe. Wool or a heavy twill.", query: "pleated wide leg trousers wool" },
      { name: "White poplin shirt", lookFor: "Crisp, slightly oversized, no visible branding. Roll the sleeves once.", query: "oversized poplin shirt white" },
      { name: "Long camel coat", lookFor: "Below the knee, clean lapel, no belt hardware. Wool-rich.", query: "long camel wool coat" },
      { name: "Leather loafers", lookFor: "Plain or with a small bar. Black or dark brown, polished.", query: "leather loafers women" },
      { name: "Structured leather bag", lookFor: "Compact top-handle or shoulder bag, smooth leather, no logo plate.", query: "structured leather top handle bag" },
    ],
    budget: [
      "Spend on what touches the skin and shows the fabric: the knit and the coat. Save on the shirt and the trousers.",
      "Read composition labels. A wool-blend coat from the high street beats a polyester one at twice the price.",
      "Pre-loved is the cheapest route to real cashmere and real leather.",
    ],
    mistakes: [
      "Visible logos. The whole point is that nobody can tell what it cost.",
      "Too many colours in one outfit. Stay in one family.",
      "Clothes that are too tight. Quiet luxury always has a little ease.",
    ],
    faq: [
      { q: "What is quiet luxury?", a: "A way of dressing that signals quality through fabric, fit and restraint instead of logos: neutral colours, classic shapes and excellent materials." },
      { q: "Can you do quiet luxury on a budget?", a: "Yes. Buy fewer pieces, choose natural fibres, keep to neutrals and avoid anything with a visible logo. The look depends more on fit and colour than on price." },
    ],
  },
  {
    key: "parisian",
    slug: "parisian-chic",
    title: "Parisian Chic Style: How French Women Dress (and the 6 Pieces You Need)",
    description:
      "Parisian chic is slightly undone, feminine and built on a few good pieces. The formula, the six key pieces, colours and shoes, and how to get the look without trying too hard.",
    h1: "Parisian chic: the art of looking like you didn't try",
    intro: [
      "Parisian style is famous for looking effortless, which takes a bit of effort. The trick is one good jacket, flat shoes and something slightly undone: a shirt half tucked, hair not quite done, a lipstick doing the work.",
      "It is feminine without being fussy. Think Jeanne Damas, Alexa Chung and Matilda Djerf: a tweed jacket, straight jeans, a striped top and ballet flats worn on repeat.",
    ],
    colours: "Navy, ecru, white, red, black, a touch of soft print.",
    fabrics: "Cotton, tweed, fine knits, denim, silk for evenings.",
    silhouette: "Soft and slightly undone. Straight jeans, a waist hint, nothing too structured.",
    shoes: "Ballet flats, low boots, loafers, a small kitten heel at night.",
    pieces: [
      { name: "Tweed or navy jacket", lookFor: "Short, boxy, a little worn-in. Navy, ecru or a muted tweed.", query: "tweed jacket" },
      { name: "Breton striped top", lookFor: "Heavy cotton, navy or red stripes on ecru, boat neck.", query: "breton striped top" },
      { name: "Straight-leg jeans", lookFor: "Mid-rise, mid-blue, cropped just above the ankle.", query: "straight leg jeans cropped" },
      { name: "Ballet flats", lookFor: "Leather, almond or round toe, black, red or nude.", query: "leather ballet flats" },
      { name: "Floral midi dress", lookFor: "Small print, soft fabric, a little waist. Worn with flats or boots.", query: "floral midi dress" },
      { name: "Trench coat", lookFor: "Classic beige, mid-length, worn open with the belt tied behind.", query: "beige trench coat" },
    ],
    budget: [
      "The jacket and the shoes carry the look. Put the money there.",
      "Stripes, jeans and tees are fine from the high street. Check the cotton is heavy.",
      "Vintage tweed jackets are often better made than new ones.",
    ],
    mistakes: [
      "Everything matching. Parisian style mixes one smart piece with one casual one.",
      "Heels all day. Flats are the default.",
      "Over-styling. Leave something undone.",
    ],
    faq: [
      { q: "What is Parisian chic?", a: "A relaxed, feminine way of dressing built on a few classic pieces — a good jacket, straight jeans, a striped top, ballet flats — worn slightly undone." },
      { q: "What shoes do French women wear?", a: "Mostly flats: ballet flats, loafers and low boots, with a small heel for evenings." },
    ],
  },
  {
    key: "offduty",
    slug: "model-off-duty",
    title: "Model Off-Duty Style: The Formula Behind Hailey Bieber's Outfits",
    description:
      "Big on top, close below, one polished shoe. The model off-duty formula, the six pieces it runs on, and how to get it at high-street prices.",
    h1: "Model off-duty: the outfit formula behind Hailey and Kendall",
    intro: [
      "Model off-duty is what models wear between jobs, and it has become the most copied everyday look of the decade. Oversized outerwear over a close-fitting base, relaxed denim, and one polished shoe that makes it look intentional.",
      "Hailey Bieber and Kendall Jenner are the reference points. The proportions are the whole trick: one big thing, one fitted thing.",
    ],
    colours: "Black, grey, white, brown, washed blue denim.",
    fabrics: "Leather, denim, heavy jersey, wool.",
    silhouette: "Big on top, close below. Or the reverse: fitted top, baggy jeans.",
    shoes: "Chunky loafers with white socks, pointed boots, clean trainers.",
    pieces: [
      { name: "Oversized blazer", lookFor: "Boxy, dropped shoulder, sleeves to the knuckles. Black, grey or brown. Size up.", query: "oversized blazer" },
      { name: "Baby tee", lookFor: "Fitted, slightly cropped, thick cotton. White and black.", query: "fitted baby tee" },
      { name: "Baggy jeans", lookFor: "Straight to wide, mid-blue or washed black, long enough to break over the shoe.", query: "baggy straight jeans" },
      { name: "Leather jacket", lookFor: "Oversized bomber or boxy blazer cut, black or chocolate.", query: "oversized leather jacket" },
      { name: "Chunky loafers", lookFor: "Black leather, lug sole. Worn with white crew socks.", query: "chunky loafers" },
      { name: "Small shoulder bag", lookFor: "Structured, leather, worn high under the arm.", query: "small leather shoulder bag" },
    ],
    budget: [
      "The blazer and the shoes are where the money shows. Tees and jeans can be cheap.",
      "Buy the blazer in men's departments: the shoulders are already oversized.",
      "Real leather is worth it for the jacket; pre-loved halves the price.",
    ],
    mistakes: [
      "Everything oversized. Keep one layer fitted or it reads as sloppy.",
      "Thin jersey tees. They cling in the wrong places; go for heavy cotton.",
      "Jeans that are too short. They should pool slightly on the shoe.",
    ],
    faq: [
      { q: "What is model off-duty style?", a: "A casual look built on proportion: oversized outerwear over a fitted base, relaxed jeans and one polished shoe, popularised by Hailey Bieber and Kendall Jenner." },
      { q: "How do I dress like Hailey Bieber?", a: "Start with an oversized blazer, a fitted white tee, baggy jeans and chunky loafers with white socks. Keep the colours to black, grey, white and brown." },
    ],
  },
  {
    key: "archive",
    slug: "archive-vintage",
    title: "Archive Fashion Style: How to Dress Like Bella Hadid (Vintage, Low-Slung, a Bit Off)",
    description:
      "Archive cool is vintage and archival pieces worn low-slung and a little off. The formula behind Bella Hadid's style, six key pieces and where to find them second-hand.",
    h1: "Archive cool: vintage, low-slung and slightly off",
    intro: [
      "Archive style mixes old designer pieces and real vintage with something that doesn't quite match. Low-rise trousers, small sunglasses, a worn leather jacket, a top from twenty years ago.",
      "Bella Hadid made it mainstream. The point is that nobody else can buy the exact same outfit, because half of it came from a resale site or a flea market.",
    ],
    colours: "Washed browns, faded black, grey, a single odd colour.",
    fabrics: "Worn leather, vintage denim, mesh, silk slips.",
    silhouette: "Low-slung on the bottom, narrow on top.",
    shoes: "Cowboy boots, kitten heels, old trainers, pointed mules.",
    pieces: [
      { name: "Vintage leather jacket", lookFor: "Worn-in, slightly boxy, brown or black. Real leather softens; faux cracks.", query: "vintage leather jacket" },
      { name: "Low-rise trousers", lookFor: "Sits on the hips, straight or slightly flared.", query: "low rise trousers" },
      { name: "Small oval sunglasses", lookFor: "Narrow, thin frame, 90s shape.", query: "small oval sunglasses" },
      { name: "Silk slip skirt", lookFor: "Bias cut, midi length, in a muted colour.", query: "silk slip skirt" },
      { name: "Cowboy boots", lookFor: "Pointed toe, worn leather, mid calf.", query: "cowboy boots women" },
      { name: "Baguette bag", lookFor: "Small, under-the-arm, ideally vintage.", query: "baguette shoulder bag" },
    ],
    budget: [
      "This is the cheapest archetype to copy well: vintage and resale are the source, not the substitute.",
      "Search resale sites by era and designer, not by trend name.",
      "New pieces should look plain, so the vintage ones stand out.",
    ],
    mistakes: [
      "Buying the whole look new. It will look like a costume.",
      "Too many statement pieces at once. One odd thing per outfit.",
      "Ignoring fit. Low-rise only works if it sits right on the hip.",
    ],
    faq: [
      { q: "What is archive fashion?", a: "Wearing older designer pieces from past collections, plus real vintage, mixed with simple basics." },
      { q: "How do I dress like Bella Hadid?", a: "Start with a worn vintage leather jacket, low-rise trousers, small oval sunglasses and pointed boots. Buy as much as you can second-hand." },
    ],
  },
  {
    key: "sculpted",
    slug: "red-carpet-glamour",
    title: "Sculpted Glamour: Zendaya's Style Formula for Evening and Every Day",
    description:
      "Structured shoulders, liquid fabrics and one dramatic line. How Zendaya-style sculpted glamour works, six key pieces and how to wear it outside the red carpet.",
    h1: "Sculpted glamour: one strong line, nothing extra",
    intro: [
      "Sculpted glamour is red-carpet thinking applied to real clothes. A strong shoulder, a defined waist and one dramatic line, in fabrics that move: satin, crepe, structured wool.",
      "Zendaya, Anya Taylor-Joy and Margot Robbie on the carpet are the references. Off the carpet, it becomes a sharp blazer worn closed, a column skirt and pointed shoes.",
    ],
    colours: "Black, deep red, chocolate, gold, ivory. Often head-to-toe one colour.",
    fabrics: "Satin, crepe, structured wool, fine jersey.",
    silhouette: "Defined shoulder and waist. Long, clean lines.",
    shoes: "Pointed pumps, slingbacks, sleek boots.",
    pieces: [
      { name: "Strong-shoulder blazer", lookFor: "Padded or sharp shoulder, nipped waist, worn closed as a top.", query: "structured shoulder blazer" },
      { name: "Satin column skirt", lookFor: "Bias cut, ankle or midi length, no frills.", query: "satin maxi skirt" },
      { name: "Monochrome suit", lookFor: "Matching blazer and trousers in one strong colour.", query: "women suit set" },
      { name: "Corset or bustier top", lookFor: "Structured, worn under a blazer or alone.", query: "structured bustier top" },
      { name: "Pointed pumps", lookFor: "Clean, high or mid heel, patent or satin.", query: "pointed pumps" },
      { name: "Column dress", lookFor: "One clean line from shoulder to floor. Crepe or jersey.", query: "column maxi dress" },
    ],
    budget: [
      "Tailoring is what makes the look; a cheap blazer can be fixed with a tailor for little money.",
      "Satin and crepe look expensive or cheap depending on weight. Choose heavier.",
      "One colour head to toe always looks more expensive than mixed colours.",
    ],
    mistakes: [
      "Too many details. One dramatic line, not five.",
      "Soft, unstructured shoulders. The shoulder makes the silhouette.",
      "Shiny thin fabric. It shows every seam.",
    ],
    faq: [
      { q: "What is Zendaya's style called?", a: "Her red-carpet look is often described as sculpted glamour: structured shoulders, liquid fabrics and a single dramatic silhouette, frequently in one colour." },
      { q: "How do I wear red-carpet style every day?", a: "Use a strong-shoulder blazer worn closed, a long column skirt or straight trousers in the same colour, and pointed shoes." },
    ],
  },
  {
    key: "street",
    slug: "street-luxe",
    title: "Street Luxe Style: How Rihanna Mixes Sportswear and Luxury",
    description:
      "Street luxe mixes sportswear with luxury: heels with hoodies, volume everywhere. The Rihanna formula, six key pieces and how to make it look expensive, not sloppy.",
    h1: "Street luxe: heels with hoodies, done properly",
    intro: [
      "Street luxe takes sportswear seriously and pairs it with things that are not sporty at all. A hoodie under a long coat, track pants with pointed heels, a jersey dress with fine jewellery.",
      "Rihanna is the reference, along with Kim Kardashian and Pharrell Williams. Volume is everywhere, and the luxury is in one or two pieces that cost real money.",
    ],
    colours: "Black, grey marl, brown, cream, one loud colour.",
    fabrics: "Heavy jersey, nylon, leather, shearling.",
    silhouette: "Oversized everywhere, with one sharp element: a heel, a bag, jewellery.",
    shoes: "Pointed heels, statement trainers, chunky boots.",
    pieces: [
      { name: "Oversized long coat", lookFor: "Past the knee, wide shoulder, wool or leather.", query: "oversized long coat" },
      { name: "Heavyweight hoodie", lookFor: "Thick cotton, boxy, plain or tiny branding.", query: "heavyweight hoodie oversized" },
      { name: "Wide track pants", lookFor: "Nylon or jersey, straight or wide, pooling on the shoe.", query: "wide leg track pants" },
      { name: "Pointed heels", lookFor: "Sharp toe, slim heel. The contrast makes the outfit.", query: "pointed heels" },
      { name: "Statement trainers", lookFor: "One pair with character, kept clean.", query: "statement sneakers" },
      { name: "Chunky gold jewellery", lookFor: "Hoops or a chain, worn with sportswear.", query: "chunky gold hoop earrings" },
    ],
    budget: [
      "Put the money in the coat and the shoes. Sportswear underneath can be cheap if it's heavy.",
      "Thin jersey ruins the look. Weight is what makes a hoodie look expensive.",
      "One real luxury accessory lifts everything around it.",
    ],
    mistakes: [
      "All sportswear, no contrast. Add one sharp piece.",
      "Logos everywhere. One is enough.",
      "Clothes that are big but cheap-looking: check fabric weight first.",
    ],
    faq: [
      { q: "What is street luxe?", a: "A style that combines sportswear and streetwear with luxury pieces, typically oversized, with one sharp element such as heels or fine jewellery." },
      { q: "How do I dress like Rihanna?", a: "Pair oversized sportswear with one luxury piece: a long coat over a hoodie, track pants with pointed heels, chunky gold jewellery." },
    ],
  },
  {
    key: "retro",
    slug: "retro-pop",
    title: "Retro Pop Style: Sabrina Carpenter, Dua Lipa and the Mini-Skirt Revival",
    description:
      "Mini lengths, corsetry, colour and a 60s or 90s reference worn with full commitment. The retro pop formula, six key pieces, and how to wear it off stage.",
    h1: "Retro pop: mini lengths, full commitment",
    intro: [
      "Retro pop borrows from the 60s and 90s and doesn't apologise for it. Short hemlines, corset tops, colour, sparkle, platform shoes.",
      "Dua Lipa, Sabrina Carpenter and Taylor Swift on tour are the references. Off stage it becomes a structured mini skirt with a knit, or a coloured co-ord with platforms.",
    ],
    colours: "Pink, red, baby blue, yellow, white, sequin silver.",
    fabrics: "Satin, sequins, tweed, stretch knits, vinyl.",
    silhouette: "Short and fitted. Waist defined.",
    shoes: "Platforms, go-go boots, Mary Janes.",
    pieces: [
      { name: "Structured mini skirt", lookFor: "A-line or straight, tweed or satin, above the knee.", query: "structured mini skirt" },
      { name: "Corset top", lookFor: "Boned, fitted, worn alone or over a shirt.", query: "corset top" },
      { name: "Platform shoes", lookFor: "Chunky sole, Mary Jane strap or knee boot.", query: "platform mary jane shoes" },
      { name: "Sequin mini dress", lookFor: "Simple shape, the sequins do the work.", query: "sequin mini dress" },
      { name: "Cropped cardigan", lookFor: "Fitted, short, in a sweet colour, buttoned.", query: "cropped cardigan" },
      { name: "Knee-high boots", lookFor: "White or black, block heel, 60s feel.", query: "knee high boots block heel" },
    ],
    budget: [
      "This is a high-street friendly style: trend pieces at low prices, worn hard.",
      "Spend on the shoes; cheap platforms are painful and look it.",
      "Vintage is good for real 60s and 90s pieces.",
    ],
    mistakes: [
      "Half-committing. Retro pop only works if you go for it.",
      "Too many references at once. Pick one decade per outfit.",
      "Hemlines that are both short and loose. Short works when it's structured.",
    ],
    faq: [
      { q: "What is retro pop style?", a: "A playful look drawing on the 60s and 90s: mini lengths, corset tops, colour, sequins and platform shoes, worn by pop stars like Dua Lipa and Sabrina Carpenter." },
      { q: "How do I dress like Sabrina Carpenter?", a: "Short structured skirts or mini dresses, corset tops, soft pinks and baby blues, platform heels or knee boots." },
    ],
  },
  {
    key: "tailoring",
    slug: "classic-tailoring",
    title: "Classic Tailoring Style: Suits, Long Coats and the Perfect Trouser Break",
    description:
      "Classic tailoring is suits worn easily, long coats and the right trouser break. The formula behind Victoria Beckham and Paul Mescal, six key pieces and the fit rules that matter.",
    h1: "Classic tailoring: suits worn like they're easy",
    intro: [
      "Classic tailoring is about the cut, not the occasion. Suits worn with trainers or a tee, long coats, trousers that break exactly once on the shoe.",
      "Victoria Beckham, Kate Middleton and Paul Mescal are the references. The pieces are simple; the fit is everything.",
    ],
    colours: "Charcoal, navy, camel, grey, white, black.",
    fabrics: "Wool suiting, flannel, cotton poplin, cashmere.",
    silhouette: "Long lines, clean shoulders, trousers with a single break.",
    shoes: "Loafers, Derbies, clean trainers, simple slingbacks.",
    pieces: [
      { name: "Long tailored coat", lookFor: "Below the knee, clean shoulder, wool-rich, single colour.", query: "long tailored wool coat" },
      { name: "Two-piece suit", lookFor: "Navy, grey or charcoal. Wear the parts separately too.", query: "women tailored suit" },
      { name: "Straight wool trousers", lookFor: "Pressed crease, one break on the shoe.", query: "straight wool trousers" },
      { name: "Crisp shirt", lookFor: "White or pale blue, sharp collar.", query: "crisp white shirt" },
      { name: "Fine knit polo or crewneck", lookFor: "Worn under a blazer instead of a shirt.", query: "fine knit polo" },
      { name: "Leather Derbies or loafers", lookFor: "Polished, simple, dark brown or black.", query: "leather derby shoes" },
    ],
    budget: [
      "Pay a tailor, not a label. Hemming and taking in a high-street suit makes it look twice the price.",
      "Wool-rich fabric matters more than the brand.",
      "One great coat over everything does most of the work.",
    ],
    mistakes: [
      "Trousers too long or too short. One clean break on the shoe.",
      "Shoulders that hang off. The shoulder seam should sit at your shoulder.",
      "Wearing a suit only for formal occasions. Break it up.",
    ],
    faq: [
      { q: "What is classic tailoring style?", a: "Dressing around well-cut suits, trousers and long coats, worn casually as well as formally, with fit as the priority." },
      { q: "How should trousers break on the shoe?", a: "For a classic look, the hem should touch the shoe with a single soft fold at the front, not pool or end above the ankle." },
    ],
  },
];

export const getStyleType = (slug: string) => STYLE_TYPES.find((s) => s.slug === slug);
export const styleTypeFor = (key: ArchetypeKey) => STYLE_TYPES.find((s) => s.key === key)!;
