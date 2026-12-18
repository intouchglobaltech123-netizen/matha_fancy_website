"use client";

import Link from "next/link";
import { findPiece } from "@/controllers/catalogue.controller";
import { useSaved } from "@/lib/shop-state";
import { PieceCardView } from "@/views/collection/PieceCardView";
import { shelf, shelfSizes } from "@/views/collection/shelf";

export function SavedView() {
  const pieces = useSaved().flatMap((slug) => findPiece(slug) ?? []);
  return (
    <section className="gutter min-h-svh bg-porcelain pb-28 pt-32 text-ink lap:pb-40 lap:pt-44">
      <h1 className="text-title">Your wishlist</h1>
      {pieces.length === 0 ? (
        <>
          <p className="mt-6 max-w-[40ch] text-lede">Tap the heart on any piece to keep it here while you decide.</p>
          <Link href="/collections" className="btn btn-wine facet mt-8">Shop the collection</Link>
        </>
      ) : (
        <ul className={`mt-12 ${shelf}`}>
          {pieces.map((piece) => <li key={piece.slug}><PieceCardView piece={piece} sizes={shelfSizes} /></li>)}
        </ul>
      )}
    </section>
  );
}
