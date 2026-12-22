import type { BagLine } from "@/controllers/bag.controller";
import { totalsOf } from "@/controllers/bag.controller";
import { whatsappLink } from "@/controllers/enquiry.controller";
import { formatPrice } from "@/lib/format";
import { shop } from "@/models/shop.model";
import { store, type Fulfilment, type Payment } from "@/models/store.model";

/** CONTROLLER — from a filled-in checkout to an order the shop can act on. */
export type Details = { name: string; phone: string; address: string; town: string; pin: string; note: string };
export type Order = {
  id: string;
  placedAt: string;
  lines: { slug: string; name: string; size?: string; qty: number; total: number }[];
  subtotal: number;
  discount?: number;
  code?: string;
  delivery: number;
  total: number;
  how: Fulfilment;
  pay: Payment;
  details: Details;
  /** true once the buyer has opened the WhatsApp message */
  sent: boolean;
};

export const emptyDetails: Details = { name: "", phone: "", address: "", town: "", pin: "", note: "" };

/** "+91 98765 43210", "098765 43210" and "9876543210" are all the same number. */
const tenDigits = (phone: string) => phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");

export function checkDetails(details: Details, how: Fulfilment) {
  const problems: Partial<Record<keyof Details, string>> = {};
  if (!details.name.trim()) problems.name = "Enter the name for this order";
  if (!/^[6-9]\d{9}$/.test(tenDigits(details.phone))) problems.phone = "Enter a 10-digit mobile number";
  if (how === "delivery") {
    if (details.address.trim().length < 6) problems.address = "Enter the house number and street";
    if (!details.town.trim()) problems.town = "Enter the town or city";
    if (!/^[1-9]\d{5}$/.test(details.pin.trim())) problems.pin = "Enter the 6-digit PIN code";
  }
  return problems;
}

export function makeOrder(lines: BagLine[], how: Fulfilment, pay: Payment, details: Details, now = new Date(), code?: string): Order {
  const { subtotal, discount, code: used, delivery, total } = totalsOf(lines, how, code);
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "2-digit", month: "2-digit", day: "2-digit" }).format(now).replace(/\D/g, "");
  const tail = Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[n % 31]).join("");
  return {
    id: `MF-${day}-${tail}`, placedAt: now.toISOString(),
    lines: lines.map(({ piece, size, qty, total }) => ({ slug: piece.slug, name: piece.name, size, qty, total })),
    subtotal, discount, code: used, delivery, total, how, pay, details: { ...details, phone: tenDigits(details.phone) }, sent: false,
  };
}

/** Asks the shop about an order that was already sent. */
export const trackLink = (order: Pick<Order, "id">) => whatsappLink(`Hello ${shop.name}, where is my order ${order.id}?`);

export const payName = (order: Pick<Order, "how" | "pay">) => store.payment[order.how].find((p) => p.id === order.pay)?.name ?? "";

export function orderLink(order: Order) {
  const { details: d } = order;
  return whatsappLink([
    `Hello ${shop.name}, I would like to place this order.`,
    "",
    `Order ${order.id}`,
    ...order.lines.map((line, i) => `${i + 1}. ${line.name}${line.size ? `, size ${line.size}` : ""} x ${line.qty} = ${formatPrice(line.total)}`),
    "",
    ...(order.discount ? [`Discount (${order.code}): -${formatPrice(order.discount)}`] : []),
    ...(order.how === "delivery" ? [`Delivery: ${order.delivery ? formatPrice(order.delivery) : "Free"}`] : []),
    `Total: ${formatPrice(order.total)}`,
    `Payment: ${payName(order)}`,
    "",
    `Name: ${d.name.trim()}`,
    `Mobile: ${d.phone}`,
    order.how === "delivery" ? `Address: ${d.address.trim()}, ${d.town.trim()} ${d.pin.trim()}` : "I will collect it from the shop.",
    ...(d.note.trim() ? [`Note: ${d.note.trim()}`] : []),
  ].join("\n"));
}
