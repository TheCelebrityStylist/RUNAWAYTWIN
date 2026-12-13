/* Tool landing pages. One page per search intent — each answers a different question. */

export type ToolPage = {
  slug: string;
  title: string; // <title>
  description: string; // meta description
  eyebrow: string;
  h1: string;
  lede: string;
  steps: [string, string][];
  sections: { h2: string; body: string[] }[];
  faq: { q: string; a: string }[];
  cta: string;
  ctaHref?: string;
};

export const TOOLS: ToolPage[] = [
  {
    slug: "what-celebrity-do-i-dress-like",
    title: "What Celebrity Do I Dress Like? Find Your Style Twin",
    description:
      "Upload a mirror selfie and find out which celebrity you dress like: Hailey Bieber, Zendaya, Sofia Richie or 37 others. Judged on your clothes, never your face. Free, no account needed.",
    eyebrow: "Style Twin",
    h1: "What celebrity do you dress like?",
    lede:
      "Upload one mirror selfie. RunwayTwin reads your outfit — the cut, the palette, the fabrics, the little signature moves — and matches it against the documented style of 40 icons. You get a percentage, the reason, and the one piece that would make it closer.",
    steps: [
      ["Upload a mirror selfie", "Full outfit in view works best. Your photo is uploaded privately and never stored."],
      ["We read the clothes", "Silhouette, colours, fabrics, shoes, bag. Never your face, body or looks: we judge the outfit, not the person."],
      ["Get your Style Twin", "\"You dress 74% like Hailey Bieber\" plus two runners-up, why, and the one piece that closes the gap. Share it as a story card."],
    ],
    sections: [
      {
        h2: "Not a personality quiz",
        body: [
          "Most \"which celebrity are you\" tests ask what you'd order for breakfast. This one looks at what you actually wear. The match is based on the styling habits each person is known for: Hailey Bieber's oversized tailoring over fitted basics, Sofia Richie's soft neutrals and no logos, Bella Hadid's low-slung archive pieces, Zendaya's sculpted shapes.",
          "The 40 icons include women and men — Kendall Jenner, Rihanna, Dua Lipa, Matilda Djerf, Alexa Chung, Carolyn Bessette-Kennedy, Harry Styles, Jacob Elordi, Timothée Chalamet, A$AP Rocky and more — and the match ignores gender. A tailored coat is a tailored coat.",
        ],
      },
      {
        h2: "From one outfit to your whole closet",
        body: [
          "One photo shows one outfit. With a free account you can snap your closet once and get your Style Twin from everything you own, then see, for any celebrity look, how much you could already wear tonight for €0.",
        ],
      },
    ],
    faq: [
      { q: "Is it free?", a: "Yes. Three photos a day without an account, more with a free account." },
      { q: "Do you use face recognition?", a: "No. RunwayTwin never identifies people or compares faces or bodies. It only describes the clothes and accessories in the photo." },
      { q: "Is my photo stored?", a: "No. It is uploaded to private storage only to be analysed and is not kept with your result." },
      { q: "How accurate is the percentage?", a: "It's an AI stylist's estimate of how close your outfit's styling is to that person's typical style. Use it for fun and for shopping ideas, not as a verdict." },
    ],
    cta: "Find my Style Twin",
    ctaHref: "https://app.runwaytwin.com/StyleTwin",
  },
  {
    slug: "ai-stylist",
    title: "AI Stylist — Your Personal AI Fashion Stylist, Free to Try",
    description:
      "RunwayTwin is an AI personal stylist: tell it the occasion, your budget and whose style you love, and get complete outfits you can shop. Or upload any photo to shop the look. 3 free looks a month.",
    eyebrow: "AI stylist",
    h1: "Your personal AI stylist",
    lede:
      "A stylist who knows every celebrity's wardrobe, never judges your budget and answers at 2am. Tell it what you need — an outfit for Saturday, a capsule for a trip, Zendaya's look for less — and get pieces you can actually buy.",
    steps: [
      ["Say what you need", "\"Wedding guest in June, under €200, I love how Sofia Richie dresses.\" Plain language is fine."],
      ["Get complete outfits", "Every piece chosen to work together: colour, proportion, fabric, shoes and bag — explained, not just listed."],
      ["Shop, swap or save", "Buy at high-street, mid-range or luxury prices, swap any piece you don't like, and save the looks you love."],
    ],
    sections: [
      {
        h2: "What an AI stylist can do for you",
        body: [
          "Build an outfit for a specific day: a wedding, a first date, a job interview, a city break. Translate a celebrity's style into something that works on you and your budget. Find what to wear with the pieces you already own. And identify every item in any photo you upload.",
          "A human stylist does all of this too — for a few hundred euros a session. RunwayTwin is the version you can ask every day.",
        ],
      },
      {
        h2: "Why it's different from asking a chatbot",
        body: [
          "General chatbots describe outfits. RunwayTwin builds them from real, shoppable pieces, shows each one at three price levels, and keeps the whole look coherent when you change something. It is trained on how stylists think — proportion, palette, fabric — not just on what's trending.",
        ],
      },
      {
        h2: "Built around celebrity style",
        body: [
          "Most people don't describe their taste in fashion terms. They say \"I want to dress like Hailey Bieber\". RunwayTwin is built for exactly that: name anyone, and it works from the formula behind their style rather than copying one outfit.",
        ],
      },
    ],
    faq: [
      { q: "Is the AI stylist free?", a: "Yes, you can start free with 3 looks a month. RunwayTwin Pro is €9.99 a month for unlimited looks and styling, with the first 7 days free." },
      { q: "Can an AI stylist really dress me well?", a: "It is very good at the parts of styling that follow rules — proportion, colour, fabric, occasion — and at finding pieces fast. It doesn't see you in the mirror, so tell it your size, fit preferences and what you feel good in." },
      { q: "Does it work for men?", a: "Yes. The AI stylist builds menswear outfits the same way." },
      { q: "Do I need to download an app?", a: "No. RunwayTwin runs in your browser on phone or desktop." },
    ],
    cta: "Talk to the AI stylist",
    ctaHref: "/stylist",
  },
  {
    slug: "find-clothes-from-picture",
    title: "Find Clothes From a Picture: Every Piece, Three Prices",
    description:
      "Upload a picture and RunwayTwin finds every piece of clothing in it: colour, fabric, cut, and where to buy it at high-street, mid-range or luxury prices. 3 free searches a month.",
    eyebrow: "Find clothes from a picture",
    h1: "Find the clothes in any picture",
    lede:
      "Screenshot it, upload it, shop it. RunwayTwin reads the whole outfit — not just the most obvious item — and gives you a shoppable list for every piece.",
    steps: [
      ["Upload the picture", "A screenshot, a street-style photo, a red-carpet shot. Full-length photos give the best results."],
      ["Get every piece", "Jacket, top, trousers, shoes, bag, jewellery. Each with its colour, fabric and cut described the way a stylist would."],
      ["Pick your price", "Every piece comes with a high-street, mid-range and luxury option, plus the total for the whole look."],
    ],
    sections: [
      {
        h2: "Why not just use Google Lens?",
        body: [
          "Google Lens is good at one thing: finding images that look like the one you gave it. Point it at a bag and it will show you similar bags. That's useful when you want the exact item and the photo is clear.",
          "It's weaker at outfits. Lens picks one object at a time, mixes in Pinterest pins and resale listings, and rarely tells you what the thing actually is. RunwayTwin works from the other direction: it names each piece first (\"cropped boxy wool blazer, charcoal, single-breasted\") and then finds it to buy. You get a full look you can actually shop, at the budget you choose.",
        ],
      },
      {
        h2: "Getting the best result from a photo",
        body: [
          "Use the sharpest version you can find. A crop from a video still works, but compression blurs texture, and texture is how you tell wool from polyester.",
          "Full-length beats close-up for outfits. If you only care about the shoes, crop to the shoes.",
          "Busy backgrounds are fine. Several people in one shot are fine too — say who you mean in the note field.",
        ],
      },
      {
        h2: "What happens to your photo",
        body: [
          "Uploads are private and are not shown to anyone else. RunwayTwin identifies clothes and accessories, never people, so there is no face recognition involved.",
        ],
      },
    ],
    faq: [
      { q: "Is it free to find clothes from a picture?", a: "Yes. A free account includes 3 looks a month. RunwayTwin Pro is €9.99 a month for unlimited looks, with the first 7 days free." },
      { q: "Will it find the exact item?", a: "When a logo, a signature design or a press credit identifies the brand, RunwayTwin names it and links to the original. Otherwise it gives the closest matches it can find, clearly labelled as similar." },
      { q: "Does it work on screenshots from Instagram or TikTok?", a: "Yes. Screenshots are the most common upload. Crop out the app interface if it covers the outfit." },
      { q: "Can I search for men's clothes?", a: "Yes. RunwayTwin reads menswear the same way: every piece, its fabric and cut, and three price levels." },
    ],
    cta: "Upload a picture",
  },
  {
    slug: "ai-outfit-finder",
    title: "AI Outfit Finder — Upload a Photo, Shop the Whole Look",
    description:
      "An AI outfit finder that breaks a photo into every piece and finds each one to buy. Works on screenshots, street style and red carpet photos. Try 3 looks free.",
    eyebrow: "AI outfit finder",
    h1: "The AI outfit finder that reads the whole look",
    lede:
      "Most clothes finders match one item. RunwayTwin reads an outfit the way a stylist does — silhouette, fabric, colour, proportion — and turns it into a list you can shop.",
    steps: [
      ["Drop in a photo", "Or skip the photo and type a celebrity's name to start from their style."],
      ["The AI breaks it down", "Each visible piece is named and described: fit, fabric, colour, details like buttons, hems and hardware."],
      ["Shop or refine", "Buy the pieces, swap any of them, or ask for the same look in a different colour or budget."],
    ],
    sections: [
      {
        h2: "What the AI actually looks at",
        body: [
          "Silhouette first: is the trouser straight, wide or tapered, where does the jacket end, how much volume is in the sleeve. Then fabric, from sheen and drape. Then colour, named precisely enough to shop (\"camel\" and \"tobacco\" are not the same coat). Then details.",
          "That description is what makes the search work. Two jackets can look identical in a thumbnail and be completely different garments in your hands.",
        ],
      },
      {
        h2: "When it can name the brand",
        body: [
          "The AI names a brand only when there is something to go on: a visible logo, a signature design, or a credit in press coverage of a celebrity look. When it is guessing from shape alone, it says so and shows similar pieces instead. We would rather send you to a good match than a wrong label.",
        ],
      },
      {
        h2: "More than a one-off search",
        body: [
          "Save the looks you like, build a virtual closet, and ask the AI stylist what to wear with what you already own. The outfit finder is the front door; the rest is there when you want it.",
        ],
      },
    ],
    faq: [
      { q: "Which AI does RunwayTwin use?", a: "RunwayTwin runs on current multimodal vision models chosen for how accurately they describe clothing, and we test them against each other on real outfit photos." },
      { q: "How accurate is the AI outfit finder?", a: "It reliably names the type, colour and cut of each visible piece. Exact brand identification depends on what the photo shows. Results are suggestions, so check the product page before you buy." },
      { q: "Is there an app?", a: "RunwayTwin works in your phone's browser, so there is nothing to install. Add it to your home screen for one-tap access." },
    ],
    cta: "Try the outfit finder",
  },
  {
    slug: "outfit-generator",
    title: "Outfit Generator — Free AI Outfit Ideas for Any Occasion",
    description:
      "Pick an occasion, season, mood and budget, add a celebrity whose style you like, and get complete outfit ideas you can shop. Or build outfits from your own closet. Try it free.",
    eyebrow: "Outfit generator",
    h1: "Outfit generator: what to wear, worked out for you",
    lede:
      "Five choices, one tap. Tell RunwayTwin where you're going, the season, the mood and what you want to spend. Add a celebrity if you like their style. You get complete outfits, every piece named, with links to buy it at your budget.",
    steps: [
      ["Set the brief", "Occasion (date night, office, brunch, airport, party and more), season, mood and budget. Leave any of them open for a wilder result."],
      ["Pick a style reference", "Optional: choose a celebrity, from Hailey Bieber to Zendaya, and the outfits lean on how they actually dress."],
      ["Shop or save", "Every piece comes with a colour palette and styling notes. Save the outfit, or shop each piece at high-street, mid-range or luxury prices."],
    ],
    sections: [
      {
        h2: "Not a random outfit generator",
        body: [
          "Random generators throw a top, a bottom and shoes together and hope. That is fine for a laugh, less so on a Friday at 7pm. This one builds each outfit to a brief: proportion, colour and fabric chosen to work together, and a short note on why.",
          "Want surprise anyway? Leave everything on \"any\" and generate again until something clicks.",
        ],
      },
      {
        h2: "Outfits from clothes you already own",
        body: [
          "With a free account you can snap your closet once. RunwayTwin tags every piece, then builds outfits only from what you own, for the real weather where you are and wherever you're going. If one piece is missing, it tells you which one, instead of telling you to buy a whole new look.",
        ],
      },
      {
        h2: "Budget is part of the brief",
        body: [
          "Choose budget-friendly, mid-range, luxury or a mix. The pieces are picked to fit, and the shop links point to retailers in that price band. Luxury taste on a high-street budget is the whole point.",
        ],
      },
    ],
    faq: [
      { q: "Is the outfit generator free?", a: "Yes. Your first look works without an account. A free account gives you 3 looks a month, plus outfits from your own closet. Pro (€9.99 a month, 7 days free) makes it unlimited." },
      { q: "Does it work for men?", a: "The occasions, moods and budgets work for anyone, but the celebrity references in the generator are currently all women. For menswear, ask the AI stylist in plain words, e.g. \"office outfit in winter, dressed like Harry Styles\"." },
      { q: "Can it use my own clothes?", a: "Yes. Add your closet once with a free account, and RunwayTwin builds outfits from it for the weather and the occasion." },
      { q: "Do I have to install an app?", a: "No. It runs in your phone's browser. Add it to your home screen for one-tap access." },
    ],
    cta: "Generate my outfit",
    ctaHref: "https://app.runwaytwin.com/OutfitGenerator",
  },
  {
    slug: "identify-clothing-brand-from-photo",
    title: "Identify a Clothing Brand From a Photo — and Find It Cheaper",
    description:
      "How to identify the brand of clothing in a photo: logos, signature designs and press credits. RunwayTwin names the brand when it can and finds the piece at three price levels.",
    eyebrow: "Identify clothing brands",
    h1: "Identify the brand from a photo",
    lede:
      "Sometimes you want the exact piece. Sometimes you want the look without the label. RunwayTwin tells you which brand it is when the photo gives it away — and finds the alternatives either way.",
    steps: [
      ["Upload the photo", "The clearer the detail — hardware, stitching, a logo — the better the odds of an exact brand."],
      ["See what can be identified", "Pieces with a visible logo or a recognisable signature design are named. Everything else is described precisely."],
      ["Original or alternative", "Link to the original where it exists, plus high-street and mid-range pieces that give the same effect."],
    ],
    sections: [
      {
        h2: "How brands give themselves away",
        body: [
          "Logos are the obvious one, but most luxury pieces don't carry a visible logo. Signature designs do the work instead: a woven-leather bag, a horsebit on a loafer, a quilted chain-strap bag, a particular buckle. These are what a trained eye — or a well-trained model — recognises.",
          "For celebrity outfits there is a third route: stylists and brands credit looks in press coverage, so a red-carpet dress is often publicly identified within a day.",
        ],
      },
      {
        h2: "When the brand can't be identified",
        body: [
          "Plain basics — a white tee, straight jeans, a black coat — usually can't be traced to one brand from a photo, and anyone who tells you otherwise is guessing. For those, the description matters more than the label: the right fabric weight and cut will get you 95% of the look for a fraction of the price.",
        ],
      },
    ],
    faq: [
      { q: "Can RunwayTwin tell if something is fake?", a: "No. It identifies designs from photos; it does not authenticate items. Buy from the brand or an authorised retailer if authenticity matters." },
      { q: "What if the photo is blurry?", a: "You will still get a description of each piece and similar items to buy, but brand identification needs visible detail." },
      { q: "Does it work for shoes, bags and jewellery?", a: "Yes. Accessories are often the easiest pieces to identify because their designs are so distinctive." },
    ],
    cta: "Identify a piece",
  },
  {
    slug: "find-dress-from-photo",
    title: "Find a Dress From a Photo — Exact Match or Lookalike",
    description:
      "Found a dress in a photo? Upload it and RunwayTwin describes the neckline, length, fabric and fit, then finds it or a lookalike at high-street, mid-range or luxury prices.",
    eyebrow: "Find a dress from a photo",
    h1: "Find that dress from a photo",
    lede:
      "Wedding guest, red carpet, someone's holiday photos. Upload the picture and get the dress — or the closest thing to it — at the price you want to pay.",
    steps: [
      ["Upload the dress", "Full-length is best: the hem and the shape of the skirt matter more than you'd think."],
      ["Get the details that matter", "Neckline, sleeve, waist, length, skirt shape, fabric and colour — the words you'd need to search for it yourself."],
      ["Shop three ways", "The original if it can be identified, plus lookalikes at high-street and mid-range prices."],
    ],
    sections: [
      {
        h2: "Why dresses are hard to search for",
        body: [
          "Type \"green satin dress\" into any shop and you will get hundreds of results that look nothing like the one you saw. The difference is in the details nobody thinks to search for: bias-cut or straight, cowl or square neck, midi or maxi, a slip or a fitted bodice.",
          "RunwayTwin writes those details out for you, then searches with them. That is why the matches actually look like the dress.",
        ],
      },
      {
        h2: "Event dresses and celebrity dresses",
        body: [
          "Red-carpet gowns are usually one-offs or runway pieces you can't buy. For those, RunwayTwin finds dresses with the same shape, colour and effect at prices that make sense for a wedding or a party, and tells you honestly when the original is not for sale.",
        ],
      },
    ],
    faq: [
      { q: "Can it find a dress from a screenshot?", a: "Yes. Screenshots from Instagram, TikTok or Pinterest work well as long as the dress is visible from neckline to hem." },
      { q: "Can I find a cheaper version of a designer dress?", a: "Yes. Every result includes a high-street and a mid-range option alongside the original." },
      { q: "Does it work for bridesmaid and wedding guest dresses?", a: "Yes. Add a note like \"wedding guest, under €150\" and the results are tailored to it." },
    ],
    cta: "Find my dress",
  },
  {
    slug: "celebrity-outfit-finder",
    title: "Celebrity Outfit Finder — ID Any Look and Shop It",
    description:
      "Upload a celebrity photo or type a name. RunwayTwin IDs every piece of the outfit and finds it at high-street, mid-range or luxury prices. Zendaya, Hailey Bieber, Rihanna and more.",
    eyebrow: "Celebrity outfit finder",
    h1: "Celebrity outfit ID, in seconds",
    lede:
      "The paparazzi shot, the red carpet, the airport look. Upload it, or just type the name, and RunwayTwin breaks down what they're wearing and where to buy it.",
    steps: [
      ["Upload or type a name", "Upload a specific photo, or type a celebrity's name to work from their signature style."],
      ["Every piece, identified", "Brands are named where a logo, signature design or press credit confirms them."],
      ["Shop the look at your price", "Original, mid-range and high-street versions, with a total for the whole outfit."],
    ],
    sections: [
      {
        h2: "Outfit ID without the waiting",
        body: [
          "Fan accounts that ID celebrity outfits are brilliant, but you wait for someone to post and they only cover the famous looks. RunwayTwin works on any photo, the moment you have it — including the Tuesday-afternoon coffee run nobody else bothered to ID.",
        ],
      },
      {
        h2: "We identify clothes, not people",
        body: [
          "RunwayTwin never runs face recognition. When you upload a photo, it reads the clothing. When you type a name, it works from that person's publicly documented style. Either way, you stay in control of what you search for.",
        ],
      },
    ],
    faq: [
      { q: "Which celebrities can I search?", a: "Anyone. Type any name and RunwayTwin builds the look from their documented style, or upload a specific photo." },
      { q: "Is it the exact outfit?", a: "When the brand is confirmed by a visible logo, signature design or press credit, yes. Otherwise you get close matches, clearly labelled." },
      { q: "Can I get celebrity outfits for less?", a: "That's the point. Every piece comes with a high-street and mid-range option next to the original." },
    ],
    cta: "Find a celebrity outfit",
  },
];

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug)!;
