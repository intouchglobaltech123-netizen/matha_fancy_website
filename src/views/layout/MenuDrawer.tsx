"use client";

import Link from "next/link";
import { getRooms } from "@/controllers/catalogue.controller";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { useSaved } from "@/lib/shop-state";
import { shop } from "@/models/shop.model";
import { priceBands } from "@/models/store.model";
import { CloseIcon } from "@/views/ui/icons";
import { OpenNow } from "@/views/ui/OpenNow";

const ID = "menu";
const dialog = () => document.getElementById(ID) as HTMLDialogElement | null;
export const openMenu = () => { dialog()?.showModal(); lockScroll(); };
const close = () => dialog()?.close();
const rooms = getRooms();
const pages = [["Home", "/"], ["Wishlist", "/saved"], ["My account", "/account"], ["Your orders", "/orders"], ["Help", "/help"], ["Visit the shop", "/visit"]] as const;

/** The whole site in one list, for phones and tablets. */
export function MenuDrawer() {
  const saved = useSaved().length;
  return (
    <dialog id={ID} aria-label="Menu" onClose={unlockScroll} onClick={(e) => e.target === e.currentTarget && close()} className="sheet sheet-left border-r border-gold/60 bg-wine text-porcelain" data-lenis-prevent>
      <div className="px-6 pb-10 pt-4">
        <div className="flex items-center justify-between">
          <Link href="/collections" onClick={close} className="font-display text-3xl">Shop all</Link>
          <button type="button" onClick={close} aria-label="Close the menu" className="-mr-2.5 grid size-11 place-items-center text-gild"><CloseIcon /></button>
        </div>
        <ul className="mt-4">
          {rooms.map((room) => <li key={room.id}><Link href={`/collections#${room.id}`} onClick={close} className="flex min-h-13 items-center justify-between border-b border-porcelain/12 text-lg">{room.name}<span lang="ta" className="font-tamil text-sm text-mist">{room.tamil}</span></Link></li>)}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2">{priceBands.slice(1).map((band) => <li key={band.id}><Link href={`/collections#${band.id}`} onClick={close} className="facet grid min-h-11 place-items-center bg-porcelain/12 px-4 text-[0.9375rem] [--cut:0.45rem]">{band.name}</Link></li>)}</ul>
        <ul className="mt-6">{pages.map(([name, href]) => <li key={href}><Link href={href} onClick={close} className="flex min-h-11 items-center gap-2">{name}{href === "/saved" && saved > 0 && <span className="tabular-nums text-gild">{saved}</span>}</Link></li>)}</ul>
        <p className="mt-6 text-[0.9375rem] text-mist"><OpenNow /></p>
        <a href={`tel:+${shop.whatsapp}`} className="thread mt-3 inline-block">Call {shop.phoneDisplay}</a>
      </div>
    </dialog>
  );
}
