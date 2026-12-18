"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Shelf } from "@/controllers/catalogue.controller";
import { PieceCardView } from "@/views/collection/PieceCardView";

/** One shelf, three ways to fill it. */
export function Favourites({ shelves }: { shelves: Shelf[] }) {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const shelf = shelves[at];
  const key = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const next = (at + by + shelves.length) % shelves.length;
    setAt(next);
    tabs.current[next]?.focus();
  };
  return (
    <section aria-labelledby="favourites" className="gutter relative z-10 bg-porcelain pb-20 pt-10 text-ink lap:pb-28 lap:pt-12">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="favourites" className="text-title">Pieces to start with</h2>
        <Link href="/collections" className="thread mb-2">See all pieces</Link>
      </div>
      <div role="tablist" aria-label="Pieces to start with" onKeyDown={key} className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lap:mx-0 lap:px-0">
        {shelves.map(({ id, name }, i) => (
          <button key={id} ref={(el) => { tabs.current[i] = el; }} id={`tab-${id}`} type="button" role="tab" aria-selected={i === at} aria-controls="shelf" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} className={`facet min-h-11 shrink-0 px-6 font-medium transition-colors duration-300 [--cut:0.55rem] focus-visible:-outline-offset-4 ${i === at ? "bg-ink text-porcelain" : "bg-ink/8 hover:bg-ink/15"}`}>{name}</button>
        ))}
      </div>
      <ul key={shelf.id} id="shelf" role="tabpanel" aria-labelledby={`tab-${shelf.id}`} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lap:mt-10 lap:grid-cols-4 lap:gap-x-8 lap:gap-y-16">
        {shelf.pieces.map((piece) => <li key={piece.slug}><PieceCardView piece={piece} sizes="(min-width: 900px) 22vw, 46vw" /></li>)}
      </ul>
    </section>
  );
}
