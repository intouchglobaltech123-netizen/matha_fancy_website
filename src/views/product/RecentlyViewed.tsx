"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { findPiece } from "@/controllers/catalogue.controller";
import { markSeen, useSeen } from "@/lib/shop-state";
import { PriceTag } from "@/views/ui/PriceTag";

/** Pieces this visitor has already looked at. On a piece's own page it also notes the visit, and leaves that piece out. */
export function RecentlyViewed({ now }: { now?: string }) {
  const seen = useSeen();
  useEffect(() => { if (now) markSeen(now); }, [now]);
  const pieces = seen.filter((slug) => slug !== now).flatMap((slug) => findPiece(slug) ?? []).slice(0, 8);
  if (!pieces.length) return null;
  return (
    <section aria-labelledby="seen" className="gutter relative z-10 bg-porcelain pb-20 text-ink lap:pb-28">
      <h2 id="seen" className="text-chapter">You looked at</h2>
      <ul className="-mx-5 mt-7 flex gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:thin] lap:mx-0 lap:gap-6 lap:px-0">
        {pieces.map((piece) => (
          <li key={piece.slug} className="w-32 shrink-0 lap:w-40">
            <Link href={`/jewellery/${piece.slug}`} className="group block">
              <span className="relative block aspect-[4/5] overflow-hidden bg-blush"><Image src={piece.image} alt="" fill sizes="160px" className="object-cover transition-transform duration-[0.9s] ease-silk group-hover:scale-108" /></span>
              <span className="mt-3 block font-display text-lg leading-tight">{piece.name}</span>
              <span className="text-[0.9375rem]"><PriceTag piece={piece} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
