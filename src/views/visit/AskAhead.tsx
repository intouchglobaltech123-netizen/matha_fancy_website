"use client";

import Link from "next/link";
import { findPiece } from "@/controllers/catalogue.controller";
import { visitEnquiry } from "@/controllers/enquiry.controller";
import { useSaved } from "@/lib/shop-state";

/** Sends the wishlist to the shop before a visit. */
export function AskAhead() {
  const names = useSaved().flatMap((slug) => findPiece(slug)?.name ?? []);
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
      <a href={visitEnquiry(names)} target="_blank" rel="noopener noreferrer" className="btn btn-gold facet">{names.length ? `Send my ${names.length === 1 ? "pick" : `${names.length} picks`} on WhatsApp` : "Ask us on WhatsApp"}</a>
      <Link href={names.length ? "/saved" : "/collections"} className="thread">{names.length ? "See my wishlist" : "Pick pieces first"}</Link>
    </div>
  );
}
