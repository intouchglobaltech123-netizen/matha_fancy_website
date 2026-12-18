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
  /** average colour, shown while the photo loads */
  tone: string;
};

export const products: readonly Product[] = [
  {
    slug: "kalyana-bridal-set", name: "Kalyana Bridal Set", tamil: "கல்யாண செட்", category: "bridal", price: 4950, priceFrom: "sample",
    finish: "Antique gold", details: ["Choker and long haram", "Jhumkas and nethi chutti", "Pair of bangles"],
    story: "Everything the muhurtham asks for, drawn by one hand so every motif agrees.", tone: "#e9d3c8",
  },
  {
    slug: "iru-haram-combo", name: "Iru Haram Combo", tamil: "இரு ஹாரம்", category: "haram", price: 2850, priceFrom: "shop",
    finish: "1 gram gold", details: ["Long haram", "Matching short necklace", "Coin and mango motifs"],
    story: "Two lengths of one design. Wear both for the wedding, one for the reception.", tone: "#ead5ca",
  },
  {
    slug: "thamarai-haram", name: "Thamarai Haram", tamil: "தாமரை ஹாரம்", category: "haram", price: 1650, priceFrom: "sample",
    finish: "Matte antique", details: ["Lotus link chain", "Kemp-set lotus pendant", "Adjustable back chain"],
    story: "A lotus for every link, opening fully at the pendant.", tone: "#ecd8ce",
  },
  {
    slug: "muthu-haram", name: "Muthu Haram", tamil: "முத்து ஹாரம்", category: "haram", price: 1450, priceFrom: "sample",
    finish: "Pearl and gold", details: ["Multi-strand pearls", "Peacock temple pendant", "Gold side motifs"],
    story: "Pearls carry the length so the gold can carry the detail.", tone: "#ecdcd3",
  },
  {
    slug: "maanga-attigai", name: "Maanga Attigai", tamil: "மாங்காய் அட்டிகை", category: "choker", price: 380, priceFrom: "shop",
    finish: "1 gram gold", details: ["Mango motif collar", "Red kemp stones", "Beaded edge"],
    story: "The mango collar every grandmother recognises, at a weight she never had.", tone: "#ead3c7",
  },
  {
    slug: "maragatham-victorian", name: "Maragatham Victorian", tamil: "மரகதம்", category: "choker", price: 980, priceFrom: "sample",
    finish: "Victorian", details: ["Polki-style stones", "Emerald green drops", "Dual-tone finish"],
    story: "Cool metal, deep green. The one that silences a silk saree.", tone: "#e6d4ca",
  },
  {
    slug: "kovil-jhumka", name: "Kovil Jhumka", tamil: "கோவில் ஜிமிக்கி", category: "earrings", price: 420, priceFrom: "sample", turns: true,
    finish: "Temple gold", details: ["Carved bell dome", "Kemp stud top", "Pearl fringe"],
    story: "Shaped like the temple bell, and nearly as hard to ignore.", tone: "#e9d2c8",
  },
  {
    slug: "pazhaya-bangles", name: "Pazhaya Bangles", tamil: "பழைய வளையல்", category: "bangles", price: 650, priceFrom: "sample", sizes: ["2.4", "2.6", "2.8"],
    finish: "Antique gold", details: ["Set of six", "Floral filigree", "Ruby kemp accents"],
    story: "Six antique bangles that sound as good as they look.", tone: "#e5ccc0",
  },
  {
    slug: "kemp-kada", name: "Kemp Kada", tamil: "கெம்பு காப்பு", category: "bangles", price: 780, priceFrom: "sample", sizes: ["2.4", "2.6", "2.8"],
    finish: "Stone-set", details: ["Pair of kadas", "Red and clear stones", "Full-circle setting"],
    story: "Stones the whole way round, so there is no wrong side up.", tone: "#e6cec3",
  },
  {
    slug: "mayil-oddiyanam", name: "Mayil Oddiyanam", tamil: "மயில் ஒட்டியாணம்", category: "bridal", price: 2250, priceFrom: "sample",
    finish: "Temple gold", details: ["Flexible carved links", "Twin peacock plaque", "Kemp stones"],
    story: "The waist belt that finishes a bride, with two peacocks at the centre.", tone: "#ead5cb",
  },
  {
    slug: "pattampoochi-chain", name: "Pattampoochi Chain", tamil: "பட்டாம்பூச்சி", category: "everyday", price: 180, priceFrom: "shop",
    finish: "Fine chain", details: ["Filigree butterfly", "Pink and clear stones", "Everyday weight"],
    story: "The smallest thing we make. It lands on the collarbone and stays there.", tone: "#eedcd4",
  },
];

/** The "New arrivals" shelf on the home page, first to last. Put the newest slugs at the front. */
export const newArrivals = ["kalyana-bridal-set", "maragatham-victorian", "thamarai-haram", "kovil-jhumka", "muthu-haram", "pazhaya-bangles", "maanga-attigai", "pattampoochi-chain"];
/** The "For the wedding" shelf. */
export const weddingPicks = ["kalyana-bridal-set", "iru-haram-combo", "mayil-oddiyanam", "muthu-haram"];
