import { percentOff, type PieceCard } from "@/controllers/catalogue.controller";
import { Price } from "./Price";

/** The price. On offer, the old price is struck through beside it. */
export function PriceTag({ piece }: { piece: Pick<PieceCard, "price" | "was" | "askPrice"> }) {
  const off = percentOff(piece);
  if (piece.askPrice) return <span>Ask for price</span>;
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2.5">
      {off > 0 && <span className="sr-only">Now </span>}<Price value={piece.price} />
      {off > 0 && <><span className="sr-only">was </span><s className="text-[0.72em] font-normal opacity-70"><Price value={piece.was!} /></s></>}
    </span>
  );
}

/** "20% off" or "Sold out", in the corner of a photo. */
export function Badge({ piece }: { piece: Pick<PieceCard, "price" | "was" | "soldOut"> }) {
  const off = percentOff(piece);
  if (!piece.soldOut && !off) return null;
  return <span className={`facet pointer-events-none absolute left-2.5 top-2.5 px-3 py-1 text-sm font-semibold [--cut:0.35rem] ${piece.soldOut ? "bg-ink text-porcelain" : "bg-kaavi text-porcelain"}`}>{piece.soldOut ? "Sold out" : `${off}% off`}</span>;
}
