"use client";

import { useDeferredValue, useEffect, useState, useSyncExternalStore, ViewTransition } from "react";
import { searchPieces, type PieceCard } from "@/controllers/catalogue.controller";
import type { Category } from "@/models/category.model";
import { priceBands } from "@/models/store.model";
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
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) queueMicrotask(() => setQuery(fromUrl));
    const onSearch = (e: Event) => { if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search); setQuery((e as CustomEvent<string>).detail); };
    window.addEventListener("matha-search", onSearch);
    return () => window.removeEventListener("matha-search", onSearch);
  }, []);
  const [orderBy, setOrderBy] = useState<OrderBy>("picked");
  // Deferred, so React runs the change as a view transition and the cards slide to their new places.
  const family = useDeferredValue(chosen), shownBand = useDeferredValue(bandId), shownFinish = useDeferredValue(finish), shownOrder = useDeferredValue(orderBy), shownQuery = useDeferredValue(query).trim();
  const found = new Set(searchPieces(shownQuery).map((p) => p.slug));
  const band = priceBands.find((b) => b.id === shownBand)!;
  const visible = pieces.filter((p) => (!family || p.category === family) && (band.id === "any" || (!p.askPrice && p.price >= band.from && p.price <= band.to)) && (!shownFinish || p.finish === shownFinish) && (!shownQuery || found.has(p.slug))).toSorted((a, b) => Number(a.soldOut ?? 0) - Number(b.soldOut ?? 0) || Number(a.askPrice ?? 0) - Number(b.askPrice ?? 0) || orders[shownOrder].by(a, b));
  const reset = () => { choose(""); setBandId("any"); setFinish(""); setQuery(""); };

  const filtered = chosen || query || finish || bandId !== "any";

  return (
    <section className="gutter min-h-svh bg-porcelain pb-28 pt-32 text-ink lap:pb-40 lap:pt-48">
      <div className="flex flex-col gap-x-12 gap-y-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-4xl lap:text-5xl">Shop</h1>
        <form role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); }} className="flex min-h-12 w-full items-center gap-3 border-b border-ink/45 transition-colors focus-within:border-ink sm:max-w-[22rem]">
          <SearchIcon />
          <input type="search" aria-label="Search by name, type or stone" placeholder="Search haram, jhumka, pearl..." value={query} onChange={(e) => { if (chosen) choose(""); setQuery(e.target.value); }} autoComplete="off" enterKeyHint="search" className="min-w-0 flex-1 bg-transparent py-2.5 outline-none placeholder:text-ink/60 [&::-webkit-search-cancel-button]:hidden" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear the search" className="grid size-11 shrink-0 place-items-center [&_svg]:size-4"><CloseIcon /></button>}
        </form>
      </div>
      <div className="relative z-30 mt-5 flex flex-col gap-x-10 border-b border-ink/20 lap:mt-7 lap:flex-row lap:items-center lap:justify-between">
        <div role="group" aria-label="Filter by type" className="-mx-5 flex gap-6 overflow-x-auto px-5 [scrollbar-width:none] lap:mx-0 lap:gap-8 lap:px-0">
          {[{ id: "", name: "All" }, ...families].map(({ id, name }) => (
            <button key={id || "all"} type="button" aria-pressed={chosen === id} onClick={() => choose(id)} className={`min-h-12 shrink-0 border-b-2 transition-colors duration-300 focus-visible:-outline-offset-4 ${chosen === id ? "border-ink font-semibold" : "border-transparent text-ink/75 hover:text-ink"}`}>{name}</button>
          ))}
        </div>
        <div className="flex justify-between gap-x-6 border-t border-ink/20 lap:justify-end lap:gap-x-7 lap:border-0">
          <Menu label="Price" value={bandId} options={priceBands} onChange={(id) => { if (linked) choose(""); setBandId(id); }} />
          <Menu label="Finish" value={finish} options={finishes} onChange={setFinish} />
          <Menu end label="Sort" value={orderBy} options={orderOptions} onChange={setOrderBy} />
        </div>
      </div>
      <p aria-live="polite" className="mt-4 text-[0.9375rem] text-ink/75">
        {visible.length} {visible.length === 1 ? "piece" : "pieces"}
        {filtered && <button type="button" onClick={reset} className="thread ml-4 text-ink">Clear all</button>}
      </p>
      {visible.length === 0 && (
        <div className="mt-16">
          <p className="max-w-[34ch] text-lede">Nothing here matches that. Try another word, price or finish.</p>
          <button type="button" onClick={reset} className="btn btn-wine facet mt-6">Show all pieces</button>
        </div>
      )}
      <ul className={`mt-5 ${shelf}`}>
        {visible.map((piece, i) => (
          <ViewTransition key={piece.slug} default="none" update="piece" enter="piece" exit="piece">
            <li><PieceCardView piece={piece} eager={i < 10} sizes={shelfSizes} /></li>
          </ViewTransition>
        ))}
      </ul>
    </section>
  );
}
