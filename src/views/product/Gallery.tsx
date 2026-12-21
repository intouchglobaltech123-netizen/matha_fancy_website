"use client";

import Image from "next/image";
import { useState } from "react";
import { cutoutOf, smallCutoutOf, type PieceView } from "@/controllers/catalogue.controller";
import { PiecePhoto } from "@/views/ui/PiecePhoto";
import { Badge } from "@/views/ui/PriceTag";
import { Loupe } from "./Loupe";

const velvet = "bg-[radial-gradient(ellipse_at_50%_42%,#6b1830,#3f0c1c_62%,#2a0612)]";

/** The photograph, a close look at it, and the piece alone on wine velvet. Thumbnails beside on a desktop, below on a phone. */
export function Gallery({ piece }: { piece: PieceView }) {
  const [at, setAt] = useState(0);
  const cutout = cutoutOf(piece.slug);
  const extras = (piece.more ?? []).map((name) => `/photos/extra/${name}.webp`);
  const views = [
    { name: "Photo", kind: "photo", thumb: <Image src={piece.image} alt="" fill loading="eager" sizes="80px" className="object-cover" /> },
    ...extras.map((src, i) => ({ name: `Photo ${i + 2}`, kind: src, thumb: <Image src={src} alt="" fill loading="eager" sizes="80px" className="object-cover" /> })),
    { name: "Close up", kind: "close", thumb: <Image src={piece.image} alt="" fill loading="eager" sizes="200px" className="scale-[2.2] object-cover" /> },
    ...(piece.noCutout ? [] : [{ name: "On velvet", kind: "velvet", thumb: <span className={`absolute inset-0 ${velvet}`}><Image src={smallCutoutOf(piece.slug)} alt="" fill unoptimized loading="eager" className="object-contain" /></span> }]),
  ];
  const kind = views[at]?.kind ?? "photo";
  return (
    <div className="flex flex-col-reverse gap-3 lap:flex-row">
      <div role="group" aria-label="Views of this piece" className="flex gap-3 lap:flex-col">
        {views.map(({ name, thumb }, i) => (
          <button key={name} type="button" aria-label={name} aria-pressed={i === at} onClick={() => setAt(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)} className={`relative aspect-[4/5] w-17 shrink-0 overflow-hidden bg-blush outline-2 -outline-offset-2 transition-[outline-color] lap:w-19 ${i === at ? "outline-wine" : "outline-transparent hover:outline-gold"}`}>{thumb}</button>
        ))}
      </div>
      <div data-product-photo={piece.slug} className="relative min-w-0 flex-1">
        {kind === "velvet"
          ? <div className={`relative aspect-[4/5] ${velvet}`}><Image src={cutout} alt={`${piece.name} on wine velvet`} fill sizes="(min-width: 900px) 40vw, 92vw" className="animate-[rise_0.5s_var(--ease-silk)] object-contain p-[4%] drop-shadow-[0_18px_16px_rgb(0_0_0/0.5)]" /></div>
          : kind === "close"
            ? <div className="relative aspect-[4/5] overflow-hidden bg-blush"><Image src={piece.image} alt={`${piece.name}, close up`} fill sizes="(min-width: 900px) 80vw, 180vw" className="scale-[2] object-cover" /></div>
            : kind !== "photo"
              ? <Loupe src={kind}><div className="relative aspect-[4/5] bg-blush"><Image src={kind} alt={piece.name} fill sizes="(min-width: 900px) 40vw, 92vw" className="object-cover" /></div></Loupe>
            : <Loupe src={piece.image}><PiecePhoto piece={piece} eager sizes="(min-width: 900px) 40vw, 92vw" /></Loupe>}
        <Badge piece={piece} />
      </div>
    </div>
  );
}
