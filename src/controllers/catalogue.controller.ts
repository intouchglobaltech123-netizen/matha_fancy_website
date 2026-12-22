import { categories } from "@/models/category.model";
import { bestSellers, newArrivals, products, weddingPicks, type Product } from "@/models/product.model";

/** CONTROLLER — shapes the catalogue into exactly what each view draws. */
export type PieceCard = Pick<Product, "slug" | "name" | "tamil" | "category" | "price" | "sizes" | "finish" | "tone" | "was" | "soldOut" | "askPrice" | "noCutout"> & { image: string };

export const imageOf = (slug: string) => `/photos/${slug}.webp`;
/** The same piece with its background removed, to stand on a stage or lie on a tray. */
export const cutoutOf = (slug: string) => `/pieces/${slug}.webp`;
/** A 320 px copy, served as it is, so menus and the tray fill at once. */
export const smallCutoutOf = (slug: string) => `/pieces/small/${slug}.webp?v=${process.env.NEXT_PUBLIC_PHOTO_VERSION}`;

const toCard = ({ slug, name, tamil, category, price, sizes, finish, tone, was, soldOut, askPrice, noCutout }: Product): PieceCard => ({ slug, name, tamil, category, price, sizes, finish, tone, askPrice, noCutout, was, soldOut, image: imageOf(slug) });

/** The shop as a row of rooms, one per family, with that family's pieces hung inside. */
export function getRooms() {
  return categories.map((c) => ({ ...c, pieces: products.filter((p) => p.category === c.id).map(toCard) }));
}
export type Room = ReturnType<typeof getRooms>[number];

const pick = (slugs: string[]) => slugs.flatMap((slug) => findPiece(slug) ?? []);

/** The tabbed shelf on the home page. */
export const getShelves = () => [
  { id: "new", name: "New arrivals", pieces: pick(newArrivals) },
  { id: "best", name: "Best sellers", pieces: pick(bestSellers) },
  { id: "five", name: "Under ₹500", pieces: products.filter((p) => !p.askPrice && p.price < 500).map(toCard) },
  { id: "thousand", name: "Under ₹1,000", pieces: products.filter((p) => !p.askPrice && p.price < 1000).map(toCard) },
  { id: "wedding", name: "For the wedding", pieces: pick(weddingPicks) },
];
export type Shelf = ReturnType<typeof getShelves>[number];

/** Whole percent off, or 0 when the piece is not on offer. */
export const percentOff = ({ price, was }: Pick<PieceCard, "price" | "was">) => (was && was > price ? Math.round((1 - price / was) * 100) : 0);

export const getCollection = () => ({ pieces: products.map(toCard), families: categories.map(({ id, name, tamil }) => ({ id, name, tamil })) });

export const getSlugs = () => products.map((p) => p.slug);

export function getPiece(slug: string) {
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;
  const family = categories.find((c) => c.id === product.category)!;
  // same family first, then whatever follows in the catalogue
  const others = products.filter((p) => p.slug !== slug);
  const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, 5).map(toCard);
  return { ...product, image: imageOf(slug), family: { id: family.id, name: family.name }, related };
}
export type PieceView = NonNullable<ReturnType<typeof getPiece>>;

export const findPiece = (slug: string) => { const product = products.find((p) => p.slug === slug); return product ? toCard(product) : null; };

/** Every word typed must appear somewhere in the piece: its name, family, finish or details. */
export function searchPieces(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products.filter((p) => {
    const text = [p.name, p.tamil, categories.find((c) => c.id === p.category)!.name, p.finish, ...p.details].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  }).map(toCard);
}

/** The cheapest thing in the shop, for "from" prices. */
export const lowestPrice = Math.min(...products.map((p) => p.price));

/** The ₹499 corner on the home page. */
export const getUnder499 = () => products.filter((p) => !p.askPrice && !p.soldOut && p.price <= 499).sort((a, b) => a.price - b.price).map(toCard);
