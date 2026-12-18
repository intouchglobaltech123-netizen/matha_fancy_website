import type { BagLine } from "@/controllers/bag.controller";
import { totalsOf } from "@/controllers/bag.controller";
import { formatPrice } from "@/lib/format";
import { shop } from "@/models/shop.model";

/** CONTROLLER — turns what a visitor picked into a ready-to-send WhatsApp message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const generalEnquiry = () => whatsappLink(`Hello ${shop.name}, I would like to know more about your jewellery.`);

const written = (name: string, size: string | undefined, qty: number, total: number) => `${name}${size ? `, size ${size}` : ""} x ${qty} = ${formatPrice(total)}`;

/** One piece, straight from its page. */
export const pieceOrder = (piece: { name: string; price: number }, qty: number, size?: string) =>
  whatsappLink(`Hello ${shop.name}, I would like to order this.\n\n${written(piece.name, size, qty, piece.price * qty)}\n\nIs it in stock?`);

/** For a piece that has run out. */
export const stockEnquiry = (name: string) => whatsappLink(`Hello ${shop.name}, when will ${name} be back in stock?`);

/** The whole tray, without filling in the checkout. */
export function bagOrder(lines: readonly BagLine[]) {
  const list = lines.map((line, i) => `${i + 1}. ${written(line.piece.name, line.size, line.qty, line.total)}`).join("\n");
  return whatsappLink(`Hello ${shop.name}, I would like to order these.\n\n${list}\n\nTotal for the pieces: ${formatPrice(totalsOf(lines).subtotal)}\n\nAre they in stock?`);
}

export const mapsLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address.mapsQuery)}`;
