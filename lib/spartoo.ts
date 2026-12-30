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
  "ugg-tasman-dupe": "ugg tasman",
  "birkenstock-boston-dupe": "birkenstock boston",
  "golden-goose-sneakers-dupe": "sneakers dames",
  "chanel-slingback-dupe": "slingback dames",
  "gucci-horsebit-loafer-dupe": "loafers dames",
  "bottega-veneta-jodie-dupe": "handtas dames",
  "dior-saddle-bag-dupe": "schoudertas dames",
  "hermes-kelly-bag-dupe": "handtas dames",
  "adidas-samba-dupe": "adidas samba",
  "veja-v10-dupe": "veja v-10",
  "new-balance-530-dupe": "new balance 530",
  "new-balance-9060-dupe": "new balance 9060",
  "dr-martens-1460-dupe": "dr martens 1460",
  "birkenstock-arizona-dupe": "birkenstock arizona",
  "ugg-ultra-mini-dupe": "ugg ultra mini",
  "onitsuka-tiger-mexico-66-dupe": "onitsuka tiger mexico 66",
  "asics-gel-1130-dupe": "asics gel-1130",
  "timberland-6-inch-boot-dupe": "timberland 6 inch",
  "salomon-xt-6-dupe": "salomon xt-6",
  "nike-cortez-dupe": "nike cortez",
  "vans-old-skool-dupe": "vans old skool",
  "adidas-handball-spezial-dupe": "handball spezial",
  "longchamp-le-pliage-dupe": "longchamp le pliage",
  "nike-air-force-1-dupe": "nike air force 1",
  "nike-dunk-low-dupe": "nike dunk low",
  "new-balance-550-dupe": "new balance 550",
  "adidas-campus-00s-dupe": "campus 00s",
  "ray-ban-wayfarer-dupe": "ray-ban wayfarer",
  "levis-501-dupe": "levis 501",
  "birkenstock-gizeh-dupe": "birkenstock gizeh",
};

// Dupes whose original Spartoo sells itself (checked 28 Dec 2026): the button says so.
export const SPARTOO_SELLS_ORIGINAL = new Set(["ugg-tasman-dupe", "birkenstock-boston-dupe", "adidas-samba-dupe", "veja-v10-dupe", "new-balance-530-dupe", "new-balance-9060-dupe", "dr-martens-1460-dupe", "birkenstock-arizona-dupe", "ugg-ultra-mini-dupe", "onitsuka-tiger-mexico-66-dupe", "asics-gel-1130-dupe", "timberland-6-inch-boot-dupe", "salomon-xt-6-dupe", "nike-cortez-dupe", "vans-old-skool-dupe", "adidas-handball-spezial-dupe", "longchamp-le-pliage-dupe", "nike-air-force-1-dupe", "nike-dunk-low-dupe", "new-balance-550-dupe", "adidas-campus-00s-dupe", "ray-ban-wayfarer-dupe", "levis-501-dupe", "birkenstock-gizeh-dupe"]);
