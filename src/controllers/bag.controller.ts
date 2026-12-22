import { findPiece, type PieceCard } from "@/controllers/catalogue.controller";
import { store, type Fulfilment } from "@/models/store.model";

/** CONTROLLER — the arithmetic of a bag. Prices are always read from the catalogue, never from the browser's copy. */
export type BagEntry = { slug: string; size?: string; qty: number };
export type BagLine = BagEntry & { key: string; piece: PieceCard; total: number };

export const keyOf = ({ slug, size }: Pick<BagEntry, "slug" | "size">) => (size ? `${slug}/${size}` : slug);
export const clampQty = (qty: number) => Math.min(store.maxPerPiece, Math.max(1, Math.round(qty) || 1));

/** Drops anything the shop no longer sells or has run out of, or that was saved without a size it now needs. */
export function toLines(entries: readonly BagEntry[]): BagLine[] {
  return entries.flatMap((entry) => {
    const piece = findPiece(entry.slug);
    if (!piece || piece.soldOut || piece.askPrice || (piece.sizes && !piece.sizes.includes(entry.size ?? ""))) return [];
    const qty = clampQty(entry.qty);
    return [{ ...entry, qty, key: keyOf(entry), piece, total: piece.price * qty }];
  });
}

export const findCode = (typed = "") => store.codes.find((c) => c.code === typed.trim().toUpperCase());

export function totalsOf(lines: readonly BagLine[], how: Fulfilment = "delivery", code?: string) {
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const delivery = !count || how === "pickup" || subtotal >= store.delivery.freeAbove ? 0 : store.delivery.fee;
  const used = findCode(code);
  const discount = used ? Math.round((subtotal * used.off) / 100) : 0;
  return { count, subtotal, discount, code: used?.code, delivery, total: subtotal - discount + delivery, toFree: Math.max(0, store.delivery.freeAbove - subtotal) };
}
