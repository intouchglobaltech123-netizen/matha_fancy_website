"use client";

import Link from "next/link";
import type { PieceCard } from "@/controllers/catalogue.controller";
import { priceEnquiry, stockEnquiry } from "@/controllers/enquiry.controller";
import { useAdd } from "./useAdd";

type Props = { piece: PieceCard; photo: () => HTMLElement | null | undefined; className?: string; /** words instead of a plus sign */ label?: boolean };

/** One tap to the tray from any card. A piece that comes in sizes goes to its page first. */
export function QuickAdd({ piece, photo, className = "", label = false }: Props) {
  const { added, add } = useAdd();
  const look = `facet min-h-11 place-items-center text-center transition-colors duration-300 [--cut:0.55rem] ${label ? "grid px-5 py-2 text-[0.9375rem] font-semibold" : "grid size-11 shrink-0"} ${className}`;
  const plus = <svg viewBox="0 0 16 16" aria-hidden className="size-4"><path d={added ? "M2.5 8.5l3.5 3.5 7.5-8" : "M8 2v12M2 8h12"} fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
  if (piece.askPrice) return <a href={priceEnquiry(piece.name)} target="_blank" rel="noopener noreferrer" aria-label={`Ask the price of ${piece.name} on WhatsApp`} className={look}>{label ? "Ask price" : plus}</a>;
  if (piece.soldOut) return <a href={stockEnquiry(piece.name)} target="_blank" rel="noopener noreferrer" aria-label={`Ask when ${piece.name} is back`} className={look}>{label ? "Ask for it" : plus}</a>;
  if (piece.sizes) return <Link href={`/jewellery/${piece.slug}`} aria-label={`Choose a size for ${piece.name}`} className={look}>{label ? "Choose size" : plus}</Link>;
  return <button type="button" aria-label={`Add ${piece.name} to your tray`} onClick={() => add(piece, { photo: photo() })} className={`${look} ${added ? "!bg-rose !text-night" : ""}`}>{label ? (added ? "Added" : "Add to tray") : plus}</button>;
}
