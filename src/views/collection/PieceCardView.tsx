"use client";

import Link from "next/link";
import { useRef } from "react";
import type { PieceCard } from "@/controllers/catalogue.controller";
import { gsap, media, useGSAP } from "@/lib/gsap";
import { QuickAdd } from "@/views/shop/QuickAdd";
import { SaveButton } from "@/views/shop/SaveButton";
import { PiecePhoto } from "@/views/ui/PiecePhoto";
import { openQuickView } from "@/views/product/QuickView";
import { EyeIcon } from "@/views/ui/icons";
import { Badge, PriceTag } from "@/views/ui/PriceTag";

/** A card that tips toward the cursor and catches light, with its own way onto the tray. */
export function PieceCardView({ piece, sizes, eager }: { piece: PieceCard; sizes: string; eager?: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(media.pointer, () => {
      const card = root.current!.querySelector<HTMLElement>("[data-tilt]")!, shine = card.querySelector<HTMLElement>("[data-shine]")!;
      gsap.set(card, { transformPerspective: 900 });
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.7, ease: "power3" }), ry = gsap.quickTo(card, "rotationY", { duration: 0.7, ease: "power3" });
      const move = (e: PointerEvent) => {
        const box = root.current!.getBoundingClientRect();
        const px = (e.clientX - box.left) / box.width, py = Math.min(1, (e.clientY - box.top) / card.offsetHeight);
        rx((0.5 - py) * 9); ry((px - 0.5) * 11);
        shine.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgb(255 248 230 / 0.5), transparent 45%)`;
        shine.style.opacity = "1";
      };
      const leave = () => { rx(0); ry(0); shine.style.opacity = "0"; };
      const el = root.current!;
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <article ref={root} className="group relative flex h-full flex-col">
      <Link href={`/jewellery/${piece.slug}`} data-cursor="View" className="block">
        <div data-tilt className="relative aspect-[4/5] overflow-hidden bg-blush">
          <PiecePhoto piece={piece} sizes={sizes} eager={eager} className="transition-transform duration-[1.2s] ease-silk group-hover:scale-105" />
          <Badge piece={piece} />
          <span data-shine aria-hidden className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500" />
        </div>
        <h3 className="mt-4 text-xl lap:text-[1.65rem]">{piece.name}</h3>
      </Link>
      <div className="mt-2 flex flex-1 flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <p><span className="text-lg font-semibold"><PriceTag piece={piece} /></span> <span className="block text-[0.9375rem] text-ink/75">{piece.finish}</span></p>
        <QuickAdd piece={piece} photo={() => root.current?.querySelector("img")} label className="w-full bg-ink text-porcelain hover:bg-kaavi sm:w-auto" />
      </div>
      <SaveButton slug={piece.slug} name={piece.name} className="absolute right-1 top-1 text-ink lap:right-2 lap:top-2" />
      <button type="button" onClick={() => openQuickView(piece.slug)} aria-label={`Quick view of ${piece.name}`} className="absolute right-1 top-12 grid size-11 place-items-center text-ink transition-opacity duration-300 lap:right-2 lap:top-13 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100"><EyeIcon /></button>
    </article>
  );
}
