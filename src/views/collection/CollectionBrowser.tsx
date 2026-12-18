"use client";

import { useDeferredValue, useState, useSyncExternalStore, ViewTransition } from "react";
import type { PieceCard } from "@/controllers/catalogue.controller";
import type { Category } from "@/models/category.model";
import { priceBands } from "@/models/store.model";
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
  const [orderBy, setOrderBy] = useState<OrderBy>("picked");
  // Deferred, so React runs the change as a view transition and the cards slide to their new places.
  const family = useDeferredValue(chosen), shownBand = useDeferredValue(bandId), shownFinish = useDeferredValue(finish), shownOrder = useDeferredValue(orderBy);
  const band = priceBands.find((b) => b.id === shownBand)!;
  const visible = pieces.filter((p) => (!family || p.category === family) && p.price >= band.from && p.price <= band.to && (!shownFinish || p.finish === shownFinish)).toSorted((a, b) => Number(a.soldOut ?? 0) - Number(b.soldOut ?? 0) || orders[shownOrder].by(a, b));
  const current = families.find((f) => f.id === family);
  const reset = () => { choose(""); setBandId("any"); setFinish(""); };

  return (
    <section className="gutter min-h-svh bg-porcelain pb-28 pt-32 text-ink lap:pb-40 lap:pt-44">
      <h1 className="text-title">The collection</h1>
      <div role="group" aria-label="Filter by family" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lap:mx-0 lap:flex-wrap lap:px-0">
        {[{ id: "", name: "All" }, ...families].map(({ id, name }) => (
          <button key={id || "all"} type="button" aria-pressed={chosen === id} onClick={() => choose(id)} className={`facet min-h-11 shrink-0 px-6 font-medium transition-colors duration-300 [--cut:0.55rem] ${chosen === id ? "bg-ink text-porcelain" : "bg-ink/8 hover:bg-ink/15"}`}>{name}</button>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <p aria-live="polite" className="text-ink/80">
          {current && <><span lang="ta" className="font-tamil">{current.tamil}</span>, </>}{visible.length} {visible.length === 1 ? "piece" : "pieces"}
        </p>
        <div className="relative z-30 grid w-full grid-cols-2 gap-3 sm:w-auto sm:grid-cols-3">
          <Menu label="Price" value={bandId} options={priceBands} onChange={(id) => { if (linked) choose(""); setBandId(id); }} />
          <Menu end label="Finish" value={finish} options={finishes} onChange={setFinish} />
          <div className="col-span-2 sm:col-span-1"><Menu label="Sort by" value={orderBy} options={orderOptions} onChange={setOrderBy} /></div>
        </div>
      </div>
      {visible.length === 0 && (
        <div className="mt-16">
          <p className="max-w-[34ch] text-lede">No {current ? current.name.toLowerCase() : "pieces"} match that price and finish.</p>
          <button type="button" onClick={reset} className="btn btn-wine facet mt-6">Show all pieces</button>
        </div>
      )}
      <ul className={`mt-8 ${shelf}`}>
        {visible.map((piece, i) => (
          <ViewTransition key={piece.slug} default="none" update="piece" enter="piece" exit="piece">
            <li><PieceCardView piece={piece} eager={i < 3} sizes={shelfSizes} /></li>
          </ViewTransition>
        ))}
      </ul>
    </section>
  );
}
