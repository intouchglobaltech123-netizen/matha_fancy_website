"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { getRooms, searchPieces } from "@/controllers/catalogue.controller";
import { formatPrice } from "@/lib/format";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { CloseIcon, SearchIcon } from "@/views/ui/icons";

const ID = "search";
const dialog = () => document.getElementById(ID) as HTMLDialogElement | null;
const open = () => {
  const sheet = dialog();
  // Hang it from wherever the name bar ends just now.
  sheet?.style.setProperty("--bar", `${document.querySelector("header")?.offsetHeight ?? 76}px`);
  sheet?.showModal();
  lockScroll();
};
const close = () => dialog()?.close();
const places = [{ href: "/saved", label: "Wishlist" }, { href: "/account", label: "My account" }, { href: "/orders", label: "Your orders" }, { href: "/help", label: "Help" }, { href: "/visit", label: "Visit the shop" }];
const tries = ["Pearl", "Kemp", "Antique", "Peacock"];
const families = getRooms();

/** Find a piece by name, family or stone. Empty, it doubles as the site menu. Hangs from under the name bar, which stays in view. */
export function Search() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const found = searchPieces(query);
  const asked = query.trim() !== "";
  const go = (e: FormEvent) => { e.preventDefault(); if (found[0]) { close(); router.push(`/jewellery/${found[0].slug}`); } };
  const shown = asked
    ? found.map((piece) => ({ key: piece.slug, href: `/jewellery/${piece.slug}`, image: piece.image, name: piece.name, line: formatPrice(piece.price) }))
    : families.map((room) => ({ key: room.id, href: `/collections#${room.id}`, image: room.pieces[0].image, name: room.name, line: `${room.pieces.length} ${room.pieces.length === 1 ? "piece" : "pieces"}` }));

  return (
    <dialog id={ID} aria-label="Search and menu" onClose={() => { unlockScroll(); setQuery(""); }} onClick={(e) => e.target === e.currentTarget && close()} className="sheet-top bg-porcelain text-ink" data-lenis-prevent>
      <div className="mx-auto max-w-[74rem] px-5 pb-10 pt-6 lap:pb-12 lap:pt-9">
        <div className="flex items-center gap-3">
          <form onSubmit={go} role="search" className="flex min-h-16 min-w-0 flex-1 items-center gap-4 bg-[#fdf3d8] px-5 text-ink ring-2 ring-gold/70 transition-shadow focus-within:ring-wine">
            <SearchIcon />
            <input type="search" aria-label="Search by name, family or stone" placeholder="Search harams, jhumkas, pearl..." value={query} onChange={(e) => setQuery(e.target.value)} autoFocus autoComplete="off" enterKeyHint="go" className="min-w-0 flex-1 bg-transparent py-3 text-lg outline-none placeholder:text-ink/60 lap:text-xl [&::-webkit-search-cancel-button]:hidden" />
            {asked && <button type="button" onClick={() => setQuery("")} className="thread text-[0.9375rem]">Clear</button>}
          </form>
          <button type="button" onClick={close} aria-label="Close search" className="grid size-16 shrink-0 place-items-center bg-wine text-gild transition-colors hover:text-porcelain"><CloseIcon /></button>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          {asked ? <p aria-live="polite" className="min-h-11 content-center">{found.length ? `${found.length} ${found.length === 1 ? "piece" : "pieces"} found` : "Nothing matches that. Try one of these:"}</p> : <p className="min-h-11 content-center text-ink/80">Try</p>}
          {(!asked || !found.length) && tries.map((word) => <button key={word} type="button" onClick={() => setQuery(word)} className="facet min-h-11 bg-ink/10 px-5 font-medium transition-colors [--cut:0.5rem] hover:bg-wine hover:text-porcelain">{word}</button>)}
        </div>
        {shown.length > 0 && (
          <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 lap:grid-cols-6">
            {shown.map((item) => (
              <li key={item.key}>
                <Link href={item.href} onClick={close} className="group block">
                  <span className="relative block aspect-[4/5] overflow-hidden bg-blush"><Image src={item.image} alt="" fill sizes="(min-width: 900px) 180px, 30vw" className="object-cover transition-transform duration-[0.9s] ease-silk group-hover:scale-110" /></span>
                  <span className="mt-3 block font-display text-lg leading-tight lap:text-xl">{item.name}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-ink/75">{item.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {!asked && <ul className="mt-9 flex flex-wrap gap-x-9 gap-y-3 border-t border-ink/20 pt-6">{places.map(({ href, label }) => <li key={href}><Link href={href} onClick={close} className="thread">{label}</Link></li>)}</ul>}
      </div>
    </dialog>
  );
}

/** On a desktop it looks like the search box it opens; on a phone there is room for the glass only. */
export function SearchButton() {
  return (
    <button type="button" onClick={open} aria-label="Search and menu" className="flex size-11 items-center justify-center gap-3 transition-colors hover:text-gild lap:h-11 lap:w-52 xl:w-64 lap:justify-start lap:bg-porcelain/12 lap:px-4 lap:hover:bg-porcelain/20">
      <SearchIcon /><span className="hidden text-[0.9375rem] lap:inline">Search jewellery</span>
    </button>
  );
}
