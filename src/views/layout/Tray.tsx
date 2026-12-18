"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { totalsOf } from "@/controllers/bag.controller";
import { cutoutOf } from "@/controllers/catalogue.controller";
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
/** Shown on the empty tray, as a hint of what could lie there. */
const ideas = ["pattampoochi-chain", "kovil-jhumka", "maanga-attigai"];

/** A round gold tray seen from where you sit, with the pieces you picked standing on it. */
function Plate({ slugs, faint = false }: { slugs: string[]; faint?: boolean }) {
  return (
    <div aria-hidden className="relative mx-auto h-48 w-full shrink-0">
      <div className="absolute inset-x-0 bottom-1 h-28 rounded-[50%] bg-[linear-gradient(170deg,#f8e2a8,#b07d2b_45%,#6b4716)] shadow-[0_22px_30px_-14px_rgb(0_0_0/0.75)]" />
      <div className="absolute inset-x-3 bottom-3.5 h-[6.1rem] rounded-[50%] bg-[radial-gradient(ellipse_at_50%_35%,#4f0f24,#2a0612_75%)] shadow-[inset_0_7px_16px_rgb(0_0_0/0.65)]" />
      <div className="absolute inset-x-9 bottom-[1.6rem] h-[4.4rem] rounded-[50%] border border-gild/45" />
      {slugs.map((slug, i) => {
        const from = i - (slugs.length - 1) / 2;
        return (
          <span key={slug} className={`absolute bottom-8 block aspect-[4/5] h-36 animate-[rise_0.7s_var(--ease-silk)] drop-shadow-[0_10px_7px_rgb(0_0_0/0.55)] ${faint ? "opacity-45" : ""}`} style={{ left: `calc(${50 + from * (64 / Math.max(slugs.length, 2))}% - 3.6rem)`, zIndex: 5 - Math.abs(Math.round(from)) }}>
            <Image src={cutoutOf(slug)} alt="" fill sizes="116px" className="object-contain" />
          </span>
        );
      })}
    </div>
  );
}

export function Tray() {
  const lines = useBagLines();
  const totals = totalsOf(lines);
  useEffect(() => () => unlockScroll(), []);

  return (
    <dialog id={ID} aria-labelledby="tray-title" onClose={unlockScroll} onClick={(e) => e.target === e.currentTarget && close()} className="sheet border-l border-gold/60 bg-wine text-porcelain" data-lenis-prevent>
      <div className="flex min-h-full flex-col px-6 pt-5 lap:px-9 lap:pt-7">
        <div className="flex items-center justify-between gap-6">
          <h2 id="tray-title" className="text-4xl">My tray</h2>
          <button type="button" onClick={close} aria-label="Close my tray" className="-mr-2.5 grid size-11 place-items-center text-gild transition-colors hover:text-porcelain"><CloseIcon /></button>
        </div>
        {lines.length === 0 ? (
          <div className="my-auto pb-16 text-center">
            <Plate slugs={ideas} faint />
            <p className="mt-9 font-display text-2xl">Your tray is waiting</p>
            <p className="mx-auto mt-3 max-w-[30ch] text-mist">Pick a chain for every day, or a haram for the wedding, and we will lay it here.</p>
            <Link href="/collections" onClick={close} className="btn btn-gold facet mt-8">Shop the collection</Link>
          </div>
        ) : (
          <>
            <div className="mt-2 [@media(max-height:900px)]:[zoom:0.78]"><Plate slugs={[...new Set(lines.map((line) => line.piece.slug))].slice(0, 5)} /></div>
            <ul className="mt-5 flex-1">
              {lines.map(({ key, piece, size, qty, total }) => (
                <li key={key} className="border-t border-porcelain/15 py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <Link href={`/jewellery/${piece.slug}`} onClick={close} className="font-display text-xl leading-tight transition-colors hover:text-gild">{piece.name}{size && <span className="field-label ml-3 font-sans">Size {size}</span>}</Link>
                    <p className="tabular-nums text-gild">{formatPrice(total)}</p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-4">
                    <Stepper qty={qty} name={piece.name} onChange={(next) => setQty(key, next)} />
                    <button type="button" onClick={() => removeFromBag(key)} aria-label={`Remove ${piece.name}`} className="thread text-[0.9375rem] text-mist">Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="sticky bottom-0 -mx-6 border-t border-gold/60 bg-wine px-6 pb-6 pt-4 lap:-mx-9 lap:px-9">
              <p className="field-label">{totals.toFree ? `Add ${formatPrice(totals.toFree)} more for free delivery` : "Your delivery is free"}</p>
              <div aria-hidden className="mb-4 mt-2 h-1 bg-porcelain/15"><div className="h-full origin-left bg-gild transition-transform duration-700 ease-silk" style={{ transform: `scaleX(${Math.min(1, totals.subtotal / store.delivery.freeAbove)})` }} /></div>
              <Totals {...totals} />
              <Link href="/checkout" onClick={close} className="btn btn-gold facet mt-5 w-full">Check out</Link>
              <p className="mt-3 text-center"><a href={bagOrder(lines)} target="_blank" rel="noopener noreferrer" className="thread">Or just send this tray on WhatsApp</a></p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

export function TrayButton() {
  const { count } = totalsOf(useBagLines());
  return (
    <button type="button" onClick={openTray} aria-label={`Open my tray, ${count} ${count === 1 ? "piece" : "pieces"}`} className="relative flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium transition-colors hover:text-gild sm:text-base">
      <span data-bag-icon className="text-gild"><TrayIcon /></span>
      <span className="hidden whitespace-nowrap sm:inline">My tray</span>
      {count > 0 && <span className="absolute -top-0.5 left-4 grid h-5 min-w-5 place-items-center rounded-full bg-gild px-1 text-[0.8125rem] font-semibold leading-none tabular-nums text-night">{count}</span>}
    </button>
  );
}
