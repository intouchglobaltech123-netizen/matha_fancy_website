import Link from "next/link";
import type { PieceCard } from "@/controllers/catalogue.controller";
import { PieceCardView } from "@/views/collection/PieceCardView";

/** Twinkle-style fixed-price corner: everything at ₹499 or less. */
export function Offer499({ pieces }: { pieces: PieceCard[] }) {
  if (!pieces.length) return null;
  return (
    <section aria-labelledby="offer499" className="gutter relative z-10 bg-porcelain pb-20 text-ink lap:pb-28">
      <div className="facet flex flex-wrap items-end justify-between gap-x-10 gap-y-4 bg-wine p-8 text-porcelain [--cut:1.1rem] lap:p-12">
        <div>
          <p className="font-display text-6xl text-gild lap:text-8xl">₹499</p>
          <h2 id="offer499" className="mt-2 text-title">Everything at ₹499 or less</h2>
        </div>
        <Link href="/collections#low" className="btn btn-gold facet">See all under ₹500</Link>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lap:grid-cols-4 lap:gap-x-8">
        {pieces.slice(0, 8).map((piece) => <li key={piece.slug}><PieceCardView piece={piece} sizes="(min-width: 900px) 22vw, 46vw" /></li>)}
      </ul>
    </section>
  );
}
