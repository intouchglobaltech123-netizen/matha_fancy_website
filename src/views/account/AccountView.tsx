"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { findPiece } from "@/controllers/catalogue.controller";
import { emptyDetails, type Details } from "@/controllers/order.controller";
import { formatPrice } from "@/lib/format";
import { forgetMe, rememberMe, useMe, useOrders, useSaved } from "@/lib/shop-state";
import { announce } from "@/views/layout/Announcer";

const fields: { key: keyof Details; label: string; complete: string; wide?: boolean }[] = [
  { key: "name", label: "Name", complete: "name" },
  { key: "phone", label: "Mobile number", complete: "tel" },
  { key: "address", label: "House number and street", complete: "street-address", wide: true },
  { key: "town", label: "Town or city", complete: "address-level2" },
  { key: "pin", label: "PIN code", complete: "postal-code" },
];

/** The buyer's own corner. There is no sign-in: everything here lives in this browser. */
export function AccountView() {
  const id = useId();
  const me = useMe(), orders = useOrders();
  const wished = useSaved().flatMap((slug) => findPiece(slug) ?? []);
  const [typed, setTyped] = useState<Partial<Details>>({});
  const [done, setDone] = useState("");
  const details: Details = { ...emptyDetails, ...me, ...typed };
  const say = (text: string) => { setDone(text); announce(text); setTyped({}); };
  const save = (e: FormEvent) => { e.preventDefault(); rememberMe(details); say("Details saved"); };
  const first = me?.name.trim().split(/\s+/)[0];

  return (
    <section className="gutter min-h-svh bg-porcelain pb-28 pt-32 text-ink lap:pb-36 lap:pt-44">
      <h1 className="text-title">{first ? `Vanakkam, ${first}` : "My account"}</h1>
      <p className="mt-5 max-w-[52ch] text-lede">Save your details once and checkout fills itself in. They are kept on this device only.</p>
      <div className="mt-12 grid items-start gap-12 lap:grid-cols-[1.15fr_1fr] lap:gap-[6vw]">
        <form onSubmit={save}>
          <h2 className="text-chapter">Your details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {fields.map(({ key, label, complete, wide }) => (
              <div key={key} className={wide ? "sm:col-span-2" : ""}>
                <label htmlFor={`${id}-${key}`} className="field-label">{label}</label>
                <input id={`${id}-${key}`} name={key} autoComplete={complete} inputMode={key === "pin" ? "numeric" : key === "phone" ? "tel" : undefined} value={details[key]} onChange={(e) => { setDone(""); setTyped({ ...typed, [key]: e.target.value }); }} className="field mt-1 [color-scheme:light]" />
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <button type="submit" className="btn btn-wine facet">Save details</button>
            {me && <button type="button" onClick={() => { forgetMe(); say("Details removed"); }} className="thread">Remove my details</button>}
            <span className="font-semibold">{done}</span>
          </div>
        </form>
        <div className="space-y-10">
          <div>
            <div className="flex items-baseline justify-between gap-4"><h2 className="text-chapter">Wishlist</h2>{wished.length > 0 && <Link href="/saved" className="thread">See all {wished.length}</Link>}</div>
            {wished.length ? (
              <ul className="mt-5 grid grid-cols-4 gap-3">{wished.slice(0, 4).map((piece) => <li key={piece.slug}><Link href={`/jewellery/${piece.slug}`} aria-label={piece.name} className="relative block aspect-[4/5] bg-blush"><Image src={piece.image} alt="" fill sizes="130px" className="object-cover" /></Link></li>)}</ul>
            ) : <p className="mt-3">Tap the heart on any piece to keep it here. <Link href="/collections" className="thread">Look around</Link></p>}
          </div>
          <div className="border-t border-ink/20 pt-8">
            <div className="flex items-baseline justify-between gap-4"><h2 className="text-chapter">Orders</h2>{orders.length > 0 && <Link href="/orders" className="thread">See all {orders.length}</Link>}</div>
            {orders.length ? (
              <ul className="mt-4">{orders.slice(0, 3).map((order) => <li key={order.id} className="flex justify-between gap-6 border-b border-ink/12 py-3 tabular-nums"><span>{order.id}</span><span>{formatPrice(order.total)}</span></li>)}</ul>
            ) : <p className="mt-3">Orders you place on this device are listed here.</p>}
          </div>
          <p className="border-t border-ink/20 pt-6"><Link href="/help" className="thread">Help with delivery and returns</Link></p>
        </div>
      </div>
    </section>
  );
}
