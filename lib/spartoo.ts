/* Spartoo NL via Awin (programme 8412, publisher 2584125, joined Nov 2026). Shoes and bags only.
   Spartoo's search works on Dutch terms that map to its category pages; English queries match odd single models,
   so each piece gets a tested Dutch keyword (checked 24 Dec 2026). */
const AWIN_MID = "8412";
const AWIN_AFF = "2584125";

export const spartooUrl = (keyword: string, ref: string) =>
  `https://www.awin1.com/cread.php?awinmid=${AWIN_MID}&awinaffid=${AWIN_AFF}&clickref=${encodeURIComponent(ref)}&ued=${encodeURIComponent(
    `https://www.spartoo.nl/search.php?keywords=${encodeURIComponent(keyword)}`,
  )}`;

// Style-guide piece name -> Spartoo keyword. Pieces not listed get no Spartoo button.
export const SPARTOO_PIECE: Record<string, string> = {
  "Leather loafers": "loafers dames",
  "Structured leather bag": "handtas dames",
  "Ballet flats": "ballerina dames",
  "Chunky loafers": "loafers dames",
  "Small shoulder bag": "schoudertas dames",
  "Cowboy boots": "western laarzen",
  "Baguette bag": "schoudertas dames",
  "Pointed pumps": "pumps dames",
  "Pointed heels": "pumps dames",
  "Statement trainers": "sneakers dames",
  "Platform shoes": "plateau",
  "Knee-high boots": "laarzen dames",
  "Leather Derbies or loafers": "veterschoenen dames",
};

// Dupe slug -> Spartoo keyword for look-alikes.
export const SPARTOO_DUPE: Record<string, string> = {
  "the-row-margaux-dupe": "handtas dames",
  "alaia-mesh-flats-dupe": "ballerina dames",
  "miu-miu-ballet-flats-dupe": "ballerina dames",
  "loewe-puzzle-bag-dupe": "handtas dames",
  "bottega-veneta-andiamo-dupe": "handtas dames",
  "hermes-oran-sandals-dupe": "teenslippers dames",
  "celine-triomphe-sunglasses-dupe": "zonnebril dames",
  "khaite-danielle-jeans-dupe": "jeans dames",
  "prada-re-edition-dupe": "schoudertas dames",
  "jacquemus-chiquito-dupe": "handtas dames",
};
