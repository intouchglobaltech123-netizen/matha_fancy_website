"use client";

import { clampQty, keyOf, toLines, type BagEntry } from "@/controllers/bag.controller";
import type { Details, Order } from "@/controllers/order.controller";
import { persistedList } from "@/lib/persisted";

/** What a visitor is doing in the shop: the tray (called "bag" in the code), the saved pieces, and the orders placed from this browser. */
const bag = persistedList<BagEntry>("matha-bag");
const saved = persistedList<string>("matha-saved");
const seen = persistedList<string>("matha-seen");
const me = persistedList<Details>("matha-me");
const orders = persistedList<Order>("matha-orders");

export const useBagLines = () => toLines(bag.useList());
export const useSaved = saved.useList;
export const useSeen = seen.useList;
export const useOrders = orders.useList;

export function addToBag(entry: BagEntry) {
  const items = bag.read(), key = keyOf(entry);
  const already = items.find((item) => keyOf(item) === key);
  bag.write(already ? items.map((item) => (item === already ? { ...item, qty: clampQty(item.qty + entry.qty) } : item)) : [...items, { ...entry, qty: clampQty(entry.qty) }]);
}
export const setQty = (key: string, qty: number) => bag.write(bag.read().map((item) => (keyOf(item) === key ? { ...item, qty: clampQty(qty) } : item)));
export const removeFromBag = (key: string) => bag.write(bag.read().filter((item) => keyOf(item) !== key));
export const emptyBag = () => bag.write([]);

export function toggleSaved(slug: string) {
  const items = saved.read();
  saved.write(items.includes(slug) ? items.filter((s) => s !== slug) : [...items, slug]);
}

/** The last few pieces looked at, newest first. */
export const markSeen = (slug: string) => seen.write([slug, ...seen.read().filter((s) => s !== slug)].slice(0, 9));

/** The buyer's own name and address, so the next checkout is already filled in. Kept in this browser only. */
export const useMe = (): Details | undefined => me.useList()[0];
export const rememberMe = (details: Details) => me.write([{ ...details, note: "" }]);
export const forgetMe = () => me.write([]);

export const keepOrder = (order: Order) => orders.write([order, ...orders.read()]);
export const markSent = (id: string) => orders.write(orders.read().map((order) => (order.id === id ? { ...order, sent: true } : order)));
