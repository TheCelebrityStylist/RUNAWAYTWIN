/* Designer dupe guides (/dupes/<slug>). Look-alikes only: shapes, colours and materials, never copied logos
   or branding (that's counterfeit, see /blog/dupes-vs-counterfeits-eu-law). No original prices: they change
   and we don't invent them. Two routes per piece: a look-alike new, or the original pre-loved. */

export type Dupe = {
  slug: string;
  original: string; // "The Row Margaux"
  brand: string;
  category: "bag" | "shoes" | "sunglasses" | "jeans";
  title: string;
  description: string;
  intro: string;
  signature: string[]; // what makes the original recognisable
  lookFor: string[]; // what to look for in a look-alike
  avoid: string; // the line you shouldn't cross
  lookalikeQuery: string;
  originalQuery: string; // pre-loved search
  styleType?: string; // /style-types slug
  wornBy?: string[];
};

export const DUPES: Dupe[] = [
  {
    slug: "the-row-margaux-dupe",
    original: "The Row Margaux",
    brand: "The Row",
    category: "bag",
    title: "The Row Margaux Dupe: What to Look For (and Where to Find It)",
    description: "The Margaux look without the waiting list: the shape, leather and handles that make it, what to look for in a look-alike, and where to find the real one pre-loved.",
    intro: "The Margaux is the bag quiet luxury is built around: soft but structured leather, two rolled handles, no logo anywhere. Its appeal is the proportion and the leather, and plenty of bags share those qualities with a design of their own.",
    signature: ["Roomy top-handle tote that keeps a soft structure", "Two rounded, rolled leather handles", "Smooth or grained leather in black, brown, taupe or grey", "No visible logo or hardware on the outside"],
    lookFor: ["Real leather. Faux leather won't slouch the right way", "Rolled handles, not flat straps", "A rectangular base so it stands on its own", "Dark brown, black or taupe for the most convincing version"],
    avoid: "A bag carrying a copied brand name, stamp or lining print is counterfeit. Go for a top-handle tote with its own design that shares the qualities above, not a near-identical copy.",
    lookalikeQuery: "leather top handle tote",
    originalQuery: "The Row Margaux",
    styleType: "quiet-luxury",
    wornBy: ["Sofia Richie", "Kendall Jenner"],
  },
  {
    slug: "alaia-mesh-flats-dupe",
    original: "Alaïa mesh ballet flats",
    brand: "Alaïa",
    category: "shoes",
    title: "Alaïa Mesh Flats Dupe: How to Get the Fishnet Ballet Flat Look",
    description: "What makes the Alaïa mesh ballet flat, what to look for in a look-alike, how to wear it, and where to find the real pair pre-loved.",
    intro: "Alaïa's mesh ballet flats turned the most sensible shoe in the wardrobe into a statement. The whole effect comes from the open fishnet mesh and a slim, pointed shape.",
    signature: ["Open fishnet mesh upper", "Slim, slightly pointed toe", "Thin strap across the instep on many versions", "Black, red and nude as the classic colours"],
    lookFor: ["Proper mesh, not perforated leather", "A narrow toe: round toes read as a different shoe", "A low, flexible sole", "A strap that sits high on the foot"],
    avoid: "Anything with a copied brand name on the insole or strap is counterfeit. Many brands make mesh ballet flats; pick one with its own design.",
    lookalikeQuery: "mesh ballet flats",
    originalQuery: "Alaia mesh ballet flats",
    styleType: "parisian-chic",
  },
  {
    slug: "miu-miu-ballet-flats-dupe",
    original: "Miu Miu satin ballet flats",
    brand: "Miu Miu",
    category: "shoes",
    title: "Miu Miu Ballet Flats Dupe: The Satin Flat Without the Logo",
    description: "The Miu Miu satin ballet flat, explained: what makes it, what to look for in a logo-free look-alike, and where to find the real pair pre-loved.",
    intro: "Miu Miu brought the satin ballet flat back. Without its logo band, what's left is a simple, delicate shoe, and that part is easy to find under other names.",
    signature: ["Satin upper with a soft sheen", "Round, slightly squared toe", "Elastic band across the top of the foot", "Pastel and classic colours"],
    lookFor: ["Satin, not shiny polyester", "A thin sole so it reads as a dance shoe", "An elastic or ribbon across the vamp", "Ballet pink, black or cream"],
    avoid: "Look-alikes that print the brand's name on the elastic. Plain elastic is a look-alike; a copied logo is counterfeit.",
    lookalikeQuery: "satin ballet flats",
    originalQuery: "Miu Miu ballet flats",
    styleType: "retro-pop",
  },
  {
    slug: "loewe-puzzle-bag-dupe",
    original: "Loewe Puzzle bag",
    brand: "Loewe",
    category: "bag",
    title: "Loewe Puzzle Bag Dupe: Geometric Bags That Get the Look",
    description: "What makes the Loewe Puzzle recognisable, what to look for in a geometric look-alike, and where to find the original pre-loved.",
    intro: "The Puzzle is built from geometric leather panels that let it fold flat. That architecture is what people recognise, more than any logo.",
    signature: ["Geometric leather panels sewn together", "Folds flat when empty", "Top handle plus a shoulder strap", "Often in two or three tonal colours"],
    lookFor: ["Visible panel seams in a geometric pattern", "Real leather so the panels hold their shape", "Both a handle and a strap", "Tan, black or a tonal colour-block"],
    avoid: "Embossed copies of the brand's logo are counterfeit, and a near-identical copy of the panel pattern can infringe the design. Look for geometric bags with their own panel layout.",
    lookalikeQuery: "geometric leather shoulder bag",
    originalQuery: "Loewe Puzzle bag",
  },
  {
    slug: "bottega-veneta-andiamo-dupe",
    original: "Bottega Veneta Andiamo",
    brand: "Bottega Veneta",
    category: "bag",
    title: "Bottega Veneta Andiamo Dupe: Woven Leather Bags That Look the Part",
    description: "The Andiamo's woven leather and knot hardware, what to look for in a look-alike, and where to find the real one pre-loved.",
    intro: "Bottega Veneta never needed a logo; the woven leather is the signature. The Andiamo adds a metal knot that closes the bag.",
    signature: ["Intrecciato woven leather", "Metal knot closure", "Soft, slightly slouchy body", "Rich colours: fondant brown, black, parakeet green"],
    lookFor: ["Woven leather, not printed or embossed weave", "Wide weave strips for the bolder look", "Gold or silver knot or ring hardware", "Deep brown or black"],
    avoid: "Copies sold under the brand's name, or reproducing its exact knot hardware, cross the line. A woven leather bag with its own design is a look-alike.",
    lookalikeQuery: "woven leather shoulder bag",
    originalQuery: "Bottega Veneta Andiamo",
    styleType: "quiet-luxury",
  },
  {
    slug: "hermes-oran-sandals-dupe",
    original: "Hermès Oran sandals",
    brand: "Hermès",
    category: "shoes",
    title: "Hermès Oran Dupe: Cut-Out Leather Slides That Get the Look",
    description: "Why the Oran sandal works, what to look for in a cut-out leather slide, and where to find the real pair pre-loved.",
    intro: "The Oran is a flat leather slide with one bold cut-out strap. It's the summer shoe of quiet luxury: simple, flat, polished.",
    signature: ["Flat leather slide", "Single wide strap with a cut-out shape", "Contrast edge stitching", "Gold, black, white and tan leather"],
    lookFor: ["Real leather with clean edges", "A wide single strap", "A thin, flat sole", "Tan, gold or black"],
    avoid: "Slides with the exact H cut-out. That shape is the brand's mark; a different cut-out is a look-alike.",
    lookalikeQuery: "flat leather slide sandals cut out",
    originalQuery: "Hermes Oran sandals",
    styleType: "quiet-luxury",
  },
  {
    slug: "celine-triomphe-sunglasses-dupe",
    original: "Celine Triomphe sunglasses",
    brand: "Celine",
    category: "sunglasses",
    title: "Celine Triomphe Sunglasses Dupe: Thick Black Acetate Frames",
    description: "What makes the Triomphe sunglasses recognisable, what to look for in a look-alike frame, and where to find the real pair pre-loved.",
    intro: "Thick black acetate in a slightly oval shape is what people picture when they think of Celine sunglasses. Without the logo at the temple, it's a classic frame that many brands make.",
    signature: ["Thick black acetate", "Rounded, slightly oval or cat-eye shape", "Logo detail at the temple", "Dark lenses"],
    lookFor: ["Acetate, not thin plastic", "Thick frame front", "UV400 lenses, always", "Plain temples"],
    avoid: "Frames with a copied logo at the temple. A thick black oval frame without branding is a look-alike.",
    lookalikeQuery: "thick black acetate oval sunglasses",
    originalQuery: "Celine Triomphe sunglasses",
    styleType: "model-off-duty",
  },
  {
    slug: "khaite-danielle-jeans-dupe",
    original: "Khaite Danielle jeans",
    brand: "Khaite",
    category: "jeans",
    title: "Khaite Danielle Jeans Dupe: High-Rise Straight Jeans That Fit the Same Way",
    description: "What makes the Danielle jean, what to look for in a high-rise straight look-alike, and where to find the real pair pre-loved.",
    intro: "The Danielle is a high-rise, straight, cropped jean in rigid denim. No gimmick: just a cut that makes legs look long.",
    signature: ["High rise", "Straight leg cut just above the ankle", "Rigid or low-stretch denim", "Clean mid-blue or vintage wash"],
    lookFor: ["Rise above the belly button", "100% cotton or very low stretch", "Straight, not tapered", "Ankle-grazing length"],
    avoid: "A high-rise straight jean is a classic cut made by many brands. Just skip anything with a copied label or branding.",
    lookalikeQuery: "high rise straight leg jeans rigid",
    originalQuery: "Khaite Danielle jeans",
    styleType: "model-off-duty",
  },
  {
    slug: "prada-re-edition-dupe",
    original: "Prada Re-Edition nylon bag",
    brand: "Prada",
    category: "bag",
    title: "Prada Re-Edition Dupe: Small Nylon Shoulder Bags",
    description: "The Re-Edition's recycled nylon, small shape and pouch, what to look for in a look-alike, and where to find the real one pre-loved.",
    intro: "The Re-Edition brought back Prada's early-2000s nylon shoulder bag, with a detachable coin pouch on the strap. The look is small, black and nylon.",
    signature: ["Small nylon shoulder bag", "Detachable mini pouch on the strap", "Triangle logo plate on the front", "Black as the default"],
    lookFor: ["Sturdy nylon, not thin polyester", "A short shoulder strap", "A mini pouch if you want the full look", "Black or a bold colour"],
    avoid: "The triangle plate is the trademark. A plain nylon bag is a look-alike; a copied plate is counterfeit.",
    lookalikeQuery: "small nylon shoulder bag",
    originalQuery: "Prada Re-Edition",
    styleType: "archive-vintage",
  },
  {
    slug: "jacquemus-chiquito-dupe",
    original: "Jacquemus Le Chiquito",
    brand: "Jacquemus",
    category: "bag",
    title: "Jacquemus Le Chiquito Dupe: Tiny Top-Handle Bags",
    description: "Why the Chiquito works, what to look for in a mini top-handle look-alike, and where to find the original pre-loved.",
    intro: "The Chiquito is almost comically small: a structured mini bag with a single top handle. The joke is the scale, and that's easy to find elsewhere.",
    signature: ["Very small structured leather body", "Single rigid top handle", "Long detachable strap on many versions", "Bright colours and neutrals"],
    lookFor: ["A rigid little body that keeps its shape", "One top handle", "A crossbody strap for practicality", "A bold colour"],
    avoid: "Copied brand lettering on the front. A mini top-handle bag in itself is a look-alike.",
    lookalikeQuery: "mini top handle bag",
    originalQuery: "Jacquemus Chiquito",
    styleType: "retro-pop",
  },
];

export const getDupe = (slug: string) => DUPES.find((d) => d.slug === slug);
