"use client";

import { useDeferredValue, useState, useSyncExternalStore, ViewTransition } from "react";
import Image from "next/image";
import { smallCutoutOf, searchPieces, type PieceCard } from "@/controllers/catalogue.controller";
import { archClip } from "@/lib/arch";
import type { Category } from "@/models/category.model";
import { priceBands } from "@/models/store.model";
import { Hem } from "@/views/ui/Hem";
import { CloseIcon, SearchIcon } from "@/views/ui/icons";
import { Menu } from "@/views/ui/Menu";
import { PieceCardView } from "./PieceCardView";
import { shelf, shelfSizes } from "./shelf";

const orders = {
  picked: { name: "Our picks", by: () => 0 },
  low: { name: "Price, low to high", by: (a: PieceCard, b: PieceCard) => a.price - b.price },
  high: { name: "Price, high to low", by: (a: PieceCard, b: PieceCard) => b.price - a.price },
  name: { name: "Name, A to Z", by: (a: PieceCard, b: PieceCard) => a.name.localeCompare(b.name) },
};
type OrderBy = keyof typeof orders;
const orderOptions = (Object.keys(orders) as OrderBy[]).map((id) => ({ id, name: orders[id].name }));
type BandId = (typeof priceBands)[number]["id"];

type Props = { pieces: PieceCard[]; families: Pick<Category, "id" | "name" | "tamil">[] };

// The chosen family lives in the URL hash, so a filtered view can be linked and shared.
const CHANGED = "mf:family";
const subscribe = (run: () => void) => {
  window.addEventListener("hashchange", run);
  window.addEventListener("popstate", run);
  window.addEventListener(CHANGED, run);
  return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); window.removeEventListener(CHANGED, run); };
};
const choose = (id: string) => {
  window.history.replaceState(window.history.state, "", id ? `#${id}` : window.location.pathname);
  window.dispatchEvent(new Event(CHANGED));
};

export function CollectionBrowser({ pieces, families }: Props) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const chosen = families.find((f) => f.id === hash)?.id ?? "";
  const linked = priceBands.find((b) => b.id === hash)?.id;
  const [picked, setBandId] = useState<BandId>("any");
  const bandId = linked ?? picked;
  const finishes = [{ id: "", name: "Any finish" }, ...[...new Set(pieces.map((p) => p.finish))].toSorted().map((name) => ({ id: name, name }))];
  const [finish, setFinish] = useState("");
  const [query, setQuery] = useState("");
  const [orderBy, setOrderBy] = useState<OrderBy>("picked");
  // Deferred, so React runs the change as a view transition and the cards slide to their new places.
  const family = useDeferredValue(chosen), shownBand = useDeferredValue(bandId), shownFinish = useDeferredValue(finish), shownOrder = useDeferredValue(orderBy), shownQuery = useDeferredValue(query).trim();
  const found = new Set(searchPieces(shownQuery).map((p) => p.slug));
  const band = priceBands.find((b) => b.id === shownBand)!;
  const visible = pieces.filter((p) => (!family || p.category === family) && p.price >= band.from && p.price <= band.to && (!shownFinish || p.finish === shownFinish) && (!shownQuery || found.has(p.slug))).toSorted((a, b) => Number(a.soldOut ?? 0) - Number(b.soldOut ?? 0) || orders[shownOrder].by(a, b));
  const current = families.find((f) => f.id === family);
  const reset = () => { choose(""); setBandId("any"); setFinish(""); setQuery(""); };

  const filtered = chosen || query || finish || bandId !== "any";
  const doors = [{ id: "", name: "All", slug: "iru-haram-combo" }, ...families.map(({ id, name }) => ({ id, name, slug: (pieces.findLast((p) => p.category === id) ?? pieces[0]).slug }))];

  return (
    <>
      <section aria-label="Find a piece" className="bg-[radial-gradient(ellipse_at_50%_0%,#5a1229,#3a0a19_55%,#2a0612)] text-porcelain">
        <div className="gutter pb-7 pt-30 lap:pb-9 lap:pt-36">
          <div className="flex flex-col gap-x-12 gap-y-5 lap:flex-row lap:items-center lap:justify-between">
            <h1 className="text-title">Shop jewellery</h1>
            <form role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); }} className="flex min-h-14 w-full items-center gap-3 border-2 border-gold bg-porcelain pl-4 text-ink focus-within:border-gild lap:max-w-[30rem]">
              <SearchIcon />
              <input type="search" aria-label="Search by name, type or stone" placeholder="Search haram, jhumka, pearl..." value={query} onChange={(e) => { if (chosen) choose(""); setQuery(e.target.value); }} autoComplete="off" enterKeyHint="search" className="min-w-0 flex-1 bg-transparent py-3 text-lg outline-none placeholder:text-ink/60 [&::-webkit-search-cancel-button]:hidden" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear the search" className="grid size-13 shrink-0 place-items-center [&_svg]:size-5"><CloseIcon /></button>}
            </form>
          </div>
          <div role="group" aria-label="Filter by type" className="-mx-5 mt-7 flex gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:justify-between lap:mx-0 lap:mt-9 lap:gap-6 lap:px-0">
            {doors.map(({ id, name, slug }) => {
              const on = chosen === id;
              return (
                <button key={id || "all"} type="button" aria-pressed={on} onClick={() => choose(id)} className="group w-[5.25rem] shrink-0 text-center sm:w-auto sm:flex-1">
                  <span className={`relative mx-auto block aspect-[4/5] w-full max-w-[8rem] transition-colors duration-300 ${on ? "bg-gild" : "bg-gold/65 group-hover:bg-gild"}`} style={{ clipPath: archClip }}>
                    <span className={`absolute inset-[2px] transition-colors duration-300 ${on ? "bg-[#e9c67c]" : "bg-[#5a1229]"}`} style={{ clipPath: archClip }}>
                      <Image src={smallCutoutOf(slug)} alt="" width={320} height={400} unoptimized loading="eager" className="absolute left-[9%] top-[14%] w-[82%] transition-transform duration-700 ease-silk group-hover:scale-108" />
                    </span>
                  </span>
                  <span className={`mt-2.5 inline-block border-b-2 pb-0.5 font-display text-lg leading-tight transition-colors lap:text-xl ${on ? "border-gild text-gild" : "border-transparent"}`}>{name}</span>
                </button>
              );
            })}
          </div>
        </div>
        <Hem />
      </section>
      <section aria-label="Pieces" className="gutter min-h-[70svh] bg-porcelain pb-28 pt-6 text-ink lap:pb-40 lap:pt-8">
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-ink/20 pb-5">
        <p aria-live="polite" className="flex items-baseline gap-3">
          <span className="font-display text-2xl">{current ? current.name : shownQuery ? "Found" : "All pieces"}</span>{current && <span lang="ta" className="font-tamil">{current.tamil}</span>}<span className="text-ink/75">{visible.length} {visible.length === 1 ? "piece" : "pieces"}</span>
          {filtered && <button type="button" onClick={reset} className="thread ml-1 text-[0.9375rem]">Clear all</button>}
        </p>
        <div className="grid w-full grid-cols-2 gap-2.5 sm:w-auto sm:grid-cols-[repeat(3,minmax(11.5rem,auto))] xl:grid-cols-[repeat(3,minmax(14.5rem,auto))]">
          <Menu label="Price" value={bandId} options={priceBands} onChange={(id) => { if (linked) choose(""); setBandId(id); }} />
          <Menu end label="Finish" value={finish} options={finishes} onChange={setFinish} />
          <div className="col-span-2 sm:col-span-1"><Menu label="Sort" value={orderBy} options={orderOptions} onChange={setOrderBy} /></div>
        </div>
      </div>
      {visible.length === 0 && (
        <div className="mt-16">
          <p className="max-w-[34ch] text-lede">Nothing here matches that. Try another word, price or finish.</p>
          <button type="button" onClick={reset} className="btn btn-wine facet mt-6">Show all pieces</button>
        </div>
      )}
      <ul className={`mt-8 ${shelf}`}>
        {visible.map((piece, i) => (
          <ViewTransition key={piece.slug} default="none" update="piece" enter="piece" exit="piece">
            <li><PieceCardView piece={piece} eager={i < 6} sizes={shelfSizes} /></li>
          </ViewTransition>
        ))}
      </ul>
      </section>
    </>
  );
}
