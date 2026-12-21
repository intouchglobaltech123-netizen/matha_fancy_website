"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { getPiece } from "@/controllers/catalogue.controller";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { CloseIcon } from "@/views/ui/icons";
import { Badge, PriceTag } from "@/views/ui/PriceTag";
import { ProductActions } from "./ProductActions";

const ID = "quick-view";
const dialog = () => document.getElementById(ID) as HTMLDialogElement | null;
const close = () => dialog()?.close();

let current = "";
const listeners = new Set<() => void>();
const subscribe = (run: () => void) => { listeners.add(run); return () => { listeners.delete(run); }; };
export const openQuickView = (slug: string) => { current = slug; listeners.forEach((run) => run()); dialog()?.showModal(); lockScroll(); };

/** A piece looked at, and bought, without leaving the shelf. */
export function QuickView() {
  const slug = useSyncExternalStore(subscribe, () => current, () => "");
  const pathname = usePathname();
  const piece = slug ? getPiece(slug) : null;
  useEffect(close, [pathname]);

  return (
    <dialog id={ID} aria-label={piece ? `Quick view of ${piece.name}` : "Quick view"} onClose={unlockScroll} onClick={(e) => e.target === e.currentTarget && close()} className="sheet-mid bg-porcelain text-ink" data-lenis-prevent>
      {piece && (
        <div key={slug} className="grid sm:grid-cols-2">
          <div className="relative aspect-square bg-blush sm:aspect-auto sm:min-h-[34rem]">
            <Image src={piece.image} alt={piece.name} fill sizes="(min-width: 640px) 31rem, 92vw" className="object-cover" />
            <Badge piece={piece} />
          </div>
          <div className="p-6 pb-8 lap:p-10">
            <p lang="ta" className="pr-10 font-tamil text-lg text-kaavi">{piece.tamil}</p>
            <h2 className="mt-1 text-chapter">{piece.name}</h2>
            <p className="mt-3 text-2xl"><PriceTag piece={piece} /></p>
            <p className="mt-4">{piece.story}</p>
            <ProductActions slug={slug} name={piece.name} price={piece.price} sizes={piece.sizes} soldOut={piece.soldOut} askPrice={piece.askPrice} brief />
            <Link href={`/jewellery/${slug}`} onClick={close} className="thread mt-6 inline-block">See full details</Link>
          </div>
          <button type="button" onClick={close} aria-label="Close quick view" className="absolute right-0 top-0 grid size-13 place-items-center bg-wine text-gild transition-colors hover:text-porcelain"><CloseIcon /></button>
        </div>
      )}
    </dialog>
  );
}
