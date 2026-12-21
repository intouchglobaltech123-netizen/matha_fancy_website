"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { totalsOf } from "@/controllers/bag.controller";
import { smallCutoutOf } from "@/controllers/catalogue.controller";
import { bagOrder } from "@/controllers/enquiry.controller";
import { formatPrice } from "@/lib/format";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { removeFromBag, setQty, useBagLines } from "@/lib/shop-state";
import { store } from "@/models/store.model";
import { Stepper } from "@/views/shop/Stepper";
import { Totals } from "@/views/shop/Totals";
import { CloseIcon, TrayIcon } from "@/views/ui/icons";

const ID = "tray";
const dialog = () => document.getElementById(ID) as HTMLDialogElement | null;
export const openTray = () => { dialog()?.showModal(); lockScroll(); };
const close = () => dialog()?.close();

const cell = "relative flex min-h-[13.5rem] flex-col items-center bg-[radial-gradient(ellipse_at_50%_32%,#6b1830,#3f0c1c_70%)] p-3 text-center shadow-[inset_0_5px_14px_rgb(0_0_0/0.5)]";

/** A jeweller's velvet tray: every piece you picked lies in its own compartment. */
export function Tray() {
  const lines = useBagLines();
  const totals = totalsOf(lines);
  const spare = Math.max(4 - lines.length, lines.length % 2);
  useEffect(() => () => unlockScroll(), []);

  return (
    <dialog id={ID} aria-labelledby="tray-title" onClose={unlockScroll} onClick={(e) => e.target === e.currentTarget && close()} className="sheet bg-porcelain text-ink" data-lenis-prevent>
      <div className="flex min-h-full flex-col">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-6 border-b border-gold bg-wine px-5 py-3 text-porcelain lap:px-7">
          <h2 id="tray-title" className="text-3xl">My tray{totals.count > 0 && <span className="ml-3 font-sans text-base text-gild">{totals.count} {totals.count === 1 ? "piece" : "pieces"}</span>}</h2>
          <button type="button" onClick={close} aria-label="Close my tray" className="-mr-2.5 grid size-11 place-items-center text-gild transition-colors hover:text-porcelain"><CloseIcon /></button>
        </div>
        <div className="flex-1 px-5 py-5 lap:px-7">
          <div className="bg-[linear-gradient(135deg,#f6dfa0,#b07d2b_30%,#f0d08a_55%,#8f6220)] p-2.5 shadow-[0_18px_28px_-14px_rgb(42_6_18/0.7)]">
            <ul className="grid grid-cols-2 gap-1.5 bg-[linear-gradient(135deg,#8f6220,#f0d08a_50%,#b07d2b)] text-porcelain">
              {lines.map(({ key, piece, size, qty, total }) => (
                <li key={key} className={cell}>
                  <Link href={`/jewellery/${piece.slug}`} onClick={close} className="group block">
                    <Image src={piece.noCutout ? piece.image : smallCutoutOf(piece.slug)} alt="" width={320} height={400} unoptimized={!piece.noCutout} className={`mx-auto h-28 w-auto ${piece.noCutout ? "aspect-[4/5] object-cover" : ""} animate-[rise_0.6s_var(--ease-silk)] drop-shadow-[0_9px_6px_rgb(0_0_0/0.55)] transition-transform duration-500 ease-silk group-hover:scale-105`} />
                    <span className="mt-1 block font-display text-lg leading-tight">{piece.name}</span>
                  </Link>
                  <p className="mt-0.5 tabular-nums text-gild">{formatPrice(total)}{size && <span className="ml-2 text-[0.9375rem] text-mist">Size {size}</span>}</p>
                  <div className="mt-auto pt-2"><Stepper qty={qty} name={piece.name} onChange={(next) => setQty(key, next)} /></div>
                  <button type="button" onClick={() => removeFromBag(key)} aria-label={`Remove ${piece.name}`} className="absolute right-0 top-0 grid size-11 place-items-center text-mist transition-colors hover:text-gild [&_svg]:size-4"><CloseIcon /></button>
                </li>
              ))}
              {Array.from({ length: spare }, (_, i) => (
                <li key={`spare-${i}`} className={`${cell} justify-center`}>
                  {i === 0 && <Link href="/collections" onClick={close} className="absolute inset-0 grid place-content-center justify-items-center gap-2 text-mist transition-colors hover:text-gild"><span aria-hidden className="grid size-12 place-items-center rounded-full border border-current text-2xl font-light leading-none">+</span>{lines.length ? "Add another" : "Add a piece"}</Link>}
                </li>
              ))}
            </ul>
          </div>
          {lines.length === 0 && (
            <div className="mt-8 text-center">
              <p className="font-display text-2xl">Your tray is empty</p>
              <p className="mx-auto mt-2 max-w-[32ch]">Pick a piece you like and we will lay it here for you.</p>
              <Link href="/collections" onClick={close} className="btn btn-wine facet mt-6">Shop the collection</Link>
            </div>
          )}
        </div>
        {lines.length > 0 && (
          <div className="sticky bottom-0 z-20 border-t border-gold bg-porcelain px-5 pb-5 pt-4 shadow-[0_-14px_24px_-18px_rgb(42_6_18/0.6)] lap:px-7">
            <p className="text-[0.9375rem] font-medium">{totals.toFree ? `Add ${formatPrice(totals.toFree)} more for free delivery` : "Your delivery is free"}</p>
            <div aria-hidden className="mb-3 mt-2 h-1.5 bg-ink/12"><div className="h-full origin-left bg-[linear-gradient(90deg,#b07d2b,#d9ab58)] transition-transform duration-700 ease-silk" style={{ transform: `scaleX(${Math.min(1, totals.subtotal / store.delivery.freeAbove)})` }} /></div>
            <Totals {...totals} />
            <Link href="/checkout" onClick={close} className="btn btn-wine facet mt-4 w-full">Check out</Link>
            <p className="mt-3 text-center text-[0.9375rem]"><a href={bagOrder(lines)} target="_blank" rel="noopener noreferrer" className="thread">Or just send this tray on WhatsApp</a></p>
          </div>
        )}
      </div>
    </dialog>
  );
}

export function TrayButton() {
  const { count } = totalsOf(useBagLines());
  return (
    <button type="button" onClick={openTray} aria-label={`Open my tray, ${count} ${count === 1 ? "piece" : "pieces"}`} className="relative flex min-h-11 items-center gap-2.5 font-semibold text-gild transition-[filter] duration-300 sm:facet sm:ml-1 sm:bg-[linear-gradient(100deg,#c08f3c,#f0d08a_48%,#cf9c43)] sm:pl-4 sm:pr-5 sm:text-wine sm:[--cut:0.55rem] sm:hover:brightness-110 sm:focus-visible:-outline-offset-4 sm:focus-visible:outline-wine">
      <span data-bag-icon><TrayIcon /></span>
      <span className="hidden whitespace-nowrap sm:inline">My tray</span>
      {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gild px-1 text-[0.8125rem] font-semibold leading-none tabular-nums text-night max-sm:absolute max-sm:-right-2.5 max-sm:-top-1 sm:bg-wine sm:text-gild">{count}</span>}
    </button>
  );
}
