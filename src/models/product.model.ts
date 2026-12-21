import type { CategoryId } from "./category.model";

/**
 * MODEL — the catalogue.
 *
 * CHECK BEFORE LAUNCH: only prices marked `priceFrom: "shop"` were published by the shop
 * (its YouTube posts). Those marked "sample" are placeholders so the store can be tried
 * end to end. Put the real price in and change the mark to "shop".
 * Photos are generated placeholders: swap the file in /public/photos for a real one.
 */
export type Product = {
  slug: string;
  name: string;
  tamil: string;
  category: CategoryId;
  price: number;
  priceFrom: "shop" | "sample";
  /** The old price, when the piece is on offer. Shows it struck through, with the percentage off. */
  was?: number;
  /** true when there is none left. It stays on show, but cannot be ordered. */
  soldOut?: boolean;
  /** Only for pieces that must fit. The buyer has to choose one. */
  sizes?: readonly string[];
  /** Shows the turn-it-yourself view on the product page. */
  turns?: boolean;
  finish: string;
  details: string[];
  story: string;
  /** No price yet: the piece shows "Ask for price" and is ordered on WhatsApp. Put the price in and remove this. */
  askPrice?: true;
  /** The photo has no clean cut-out in /public/pieces, so the photo itself is used. */
  noCutout?: true;
  /** More photographs, in /public/photos/extra, shown after the main one on the product page. */
  more?: string[];
  /** average colour, shown while the photo loads */
  tone: string;
};

export const products: readonly Product[] = [
  {
    slug: "kalyana-bridal-set", name: "Kalyana Bridal Set", tamil: "கல்யாண செட்", category: "bridal", price: 4950, priceFrom: "sample",
    finish: "Antique gold", details: ["Choker and long haram", "Jhumkas and nethi chutti", "Pair of bangles"],
    story: "Everything the muhurtham asks for, drawn by one hand so every motif agrees.", tone: "#eddfbe",
  },
  {
    slug: "iru-haram-combo", name: "Iru Haram Combo", tamil: "இரு ஹாரம்", category: "haram", price: 2850, priceFrom: "shop",
    finish: "1 gram gold", details: ["Long haram", "Matching short necklace", "Coin and mango motifs"],
    story: "Two lengths of one design. Wear both for the wedding, one for the reception.", tone: "#eddfbe",
  },
  {
    slug: "thamarai-haram", name: "Thamarai Haram", tamil: "தாமரை ஹாரம்", category: "haram", price: 1650, priceFrom: "sample",
    finish: "Matte antique", details: ["Lotus link chain", "Kemp-set lotus pendant", "Adjustable back chain"],
    story: "A lotus for every link, opening fully at the pendant.", tone: "#eddfbe",
  },
  {
    slug: "muthu-haram", name: "Muthu Haram", tamil: "முத்து ஹாரம்", category: "haram", price: 1450, priceFrom: "sample",
    finish: "Pearl and gold", details: ["Multi-strand pearls", "Peacock temple pendant", "Gold side motifs"],
    story: "Pearls carry the length so the gold can carry the detail.", tone: "#eddfbe",
  },
  {
    slug: "maanga-attigai", name: "Maanga Attigai", tamil: "மாங்காய் அட்டிகை", category: "choker", price: 380, priceFrom: "shop",
    finish: "1 gram gold", details: ["Mango motif collar", "Red kemp stones", "Beaded edge"],
    story: "The mango collar every grandmother recognises, at a weight she never had.", tone: "#eddfbe",
  },
  {
    slug: "maragatham-victorian", name: "Maragatham Victorian", tamil: "மரகதம்", category: "choker", price: 980, priceFrom: "sample",
    finish: "Victorian", details: ["Polki-style stones", "Emerald green drops", "Dual-tone finish"],
    story: "Cool metal, deep green. The one that silences a silk saree.", tone: "#eddfbe",
  },
  {
    slug: "kovil-jhumka", name: "Kovil Jhumka", tamil: "கோவில் ஜிமிக்கி", category: "earrings", price: 420, priceFrom: "sample", turns: true,
    finish: "Temple gold", details: ["Carved bell dome", "Kemp stud top", "Pearl fringe"],
    story: "Shaped like the temple bell, and nearly as hard to ignore.", tone: "#eddfbe",
  },
  {
    slug: "pazhaya-bangles", name: "Pazhaya Bangles", tamil: "பழைய வளையல்", category: "bangles", price: 650, priceFrom: "sample", sizes: ["2.4", "2.6", "2.8"],
    finish: "Antique gold", details: ["Set of six", "Floral filigree", "Ruby kemp accents"],
    story: "Six antique bangles that sound as good as they look.", tone: "#eddfbe",
  },
  {
    slug: "kemp-kada", name: "Kemp Kada", tamil: "கெம்பு காப்பு", category: "bangles", price: 780, priceFrom: "sample", sizes: ["2.4", "2.6", "2.8"],
    finish: "Stone-set", details: ["Pair of kadas", "Red and clear stones", "Full-circle setting"],
    story: "Stones the whole way round, so there is no wrong side up.", tone: "#eddfbe",
  },
  {
    slug: "mayil-oddiyanam", name: "Mayil Oddiyanam", tamil: "மயில் ஒட்டியாணம்", category: "bridal", price: 2250, priceFrom: "sample",
    finish: "Temple gold", details: ["Flexible carved links", "Twin peacock plaque", "Kemp stones"],
    story: "The waist belt that finishes a bride, with two peacocks at the centre.", tone: "#eddfbe",
  },
  {
    slug: "pattampoochi-chain", name: "Pattampoochi Chain", tamil: "பட்டாம்பூச்சி", category: "everyday", price: 180, priceFrom: "shop",
    finish: "Fine chain", details: ["Filigree butterfly", "Pink and clear stones", "Everyday weight"],
    story: "The smallest thing we make. It lands on the collarbone and stays there.", tone: "#eddfbe",
  },
  {
    slug: "mullai-necklace", name: "Mullai Necklace", tamil: "முல்லை நெக்லஸ்", category: "choker", price: 1250, priceFrom: "sample",
    finish: "Bright gold", details: ["Rows of jasmine-bud drops", "Fine woven band", "Sits close at the collarbone"],
    story: "A fringe of golden buds that catches light from every side. As easy with a silk saree as with a cotton one.", tone: "#eddfbe",
    more: ["mullai-necklace-1", "mullai-necklace-2", "mullai-necklace-3"],
  },
  {
    slug: "pirai-bangles", name: "Pirai Bangles", tamil: "பிறை வளையல்", category: "bangles", price: 850, priceFrom: "sample", sizes: ["2.4", "2.6", "2.8"],
    finish: "Bright gold", details: ["Set of four", "Crescent-moon links", "Small ruby and white stones"],
    story: "Little crescents linked hand to hand, with a stone set in each. Wear all four, or split them between two wrists.", tone: "#eddfbe", more: ["pirai-bangles-1"],
  },
  {
    slug: "butterfly-bangle", name: "Butterfly Bangle", tamil: "பட்டாம்பூச்சி வளையல்", category: "bangles", price: 0, priceFrom: "sample", askPrice: true,
    finish: "Premium gold finish", details: ["Single openable bangle", "Black and white enamel butterflies", "Light and comfortable"],
    story: "Two little butterflies settle on a slim gold band. Easy to slip on, smart enough for every occasion.", tone: "#eddfbe", more: ["butterfly-bangle-1"],
  },
  {
    slug: "emerald-stone-bangles", name: "Pachai Kal Bangles", tamil: "பச்சைக்கல் வளையல்", category: "bangles", price: 0, priceFrom: "sample", askPrice: true,
    finish: "Gold with stones", details: ["Pair of bangles", "Emerald green and white cut stones", "Slim gold band"],
    story: "Long white stones and green squares run down the front of a fine band, a pair made for silk sarees.", tone: "#eddfbe", more: ["emerald-stone-bangles-1"],
  },
  {
    slug: "mayil-chandbali", name: "Mayil Chandbali", tamil: "மயில் சாந்த்பாலி", category: "earrings", price: 0, priceFrom: "sample", askPrice: true,
    finish: "Antique gold", details: ["Moon-shaped chandbali", "Three hanging jhumkas", "Pearl drops"],
    story: "A peacock inside a crescent moon, with three little bells and pearls swinging below.", tone: "#eddfbe", more: ["mayil-chandbali-1"],
  },
  {
    slug: "red-jhumka-ear-chain", name: "Red Jhumka with Ear Chain", tamil: "சிவப்பு ஜிமிக்கி", category: "earrings", price: 0, priceFrom: "sample", askPrice: true,
    finish: "Antique gold", details: ["Jhumka with ear chain (mattal)", "Red bead drops", "Round red stud top"],
    story: "A full jhumka with its own chain that sweeps back into the hair. New in the shop.", tone: "#eddfbe", noCutout: true,
  },
  {
    slug: "pachai-necklace-set", name: "Pachai Necklace Set", tamil: "பச்சை நெக்லஸ் செட்", category: "choker", price: 0, priceFrom: "sample", askPrice: true,
    finish: "Antique gold", details: ["Necklace and matching earrings", "Green drop stones", "Adjustable chain"],
    story: "A row of green drops in beaded antique gold, with earrings to match.", tone: "#eddfbe", more: ["pachai-necklace-set-1"],
  },
  {
    slug: "oxidised-pearl-set", name: "Oxidised Pearl Choker Set", tamil: "முத்து சோக்கர் செட்", category: "choker", price: 0, priceFrom: "sample", askPrice: true,
    finish: "Oxidised silver", details: ["Five-row pearl choker", "Large flower pendant", "Matching jhumkas"],
    story: "Rows of pearls meet a carved oxidised pendant. For when gold is not the mood.", tone: "#eddfbe", more: ["oxidised-pearl-set-1"],
  },
  {
    slug: "crystal-anklet", name: "Crystal Anklet", tamil: "கொலுசு", category: "fancy", price: 120, priceFrom: "shop", noCutout: true,
    finish: "Gold with crystals", details: ["Single anklet", "Small coloured crystals", "Fine chain"],
    story: "A thin chain of tiny coloured crystals that catches light as you walk.", tone: "#eddfbe",
  },
  {
    slug: "bow-hair-clips", name: "Bow Hair Clips", tamil: "ஹேர் கிளிப்", category: "fancy", price: 0, priceFrom: "sample", askPrice: true,
    finish: "Crystal", details: ["Bow-shaped hair clip", "Six colours", "Crystal stones"],
    story: "Sparkling bows in pink, lilac, rose, peach, green and candy pink. Tell us the colour you want.", tone: "#eddfbe", more: ["bow-hair-clips-1"],
  },
];

/** The "New arrivals" shelf on the home page, first to last. Put the newest slugs at the front. */
export const newArrivals = ["red-jhumka-ear-chain", "butterfly-bangle", "pachai-necklace-set", "mayil-chandbali", "mullai-necklace", "pirai-bangles", "kalyana-bridal-set", "maragatham-victorian"];
/** The "For the wedding" shelf. */
export const weddingPicks = ["kalyana-bridal-set", "iru-haram-combo", "mayil-oddiyanam", "muthu-haram"];
