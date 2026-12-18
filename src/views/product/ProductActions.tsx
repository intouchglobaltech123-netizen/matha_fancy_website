"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type MouseEvent } from "react";
import { pieceOrder, stockEnquiry } from "@/controllers/enquiry.controller";
import { formatPrice } from "@/lib/format";
import { addToBag, useBagLines } from "@/lib/shop-state";
import { store } from "@/models/store.model";
import { openTray } from "@/views/layout/Tray";
import { Magnetic } from "@/views/motion/Magnetic";
import { SaveButton } from "@/views/shop/SaveButton";
import { Stepper } from "@/views/shop/Stepper";
import { useAdd } from "@/views/shop/useAdd";
import { ShareButton } from "./ShareButton";

type Props = { slug: string; name: string; price: number; sizes?: readonly string[]; soldOut?: boolean; /** for the quick view: only what is needed to buy */ brief?: boolean };

export function ProductActions({ slug, name, price, sizes, soldOut, brief = false }: Props) {
  const router = useRouter();
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [asked, setAsked] = useState(false);
  const { added, add } = useAdd();
  const onTray = useBagLines().some((line) => line.slug === slug);
  const id = useId();
  const missing = Boolean(sizes) && !size;

  const ready = () => {
    if (!missing) return true;
    setAsked(true);
    document.getElementById(`${id}-0`)?.focus();
    return false;
  };
  const put = () => { if (ready()) add({ slug, name }, { size: size || undefined, qty, photo: document.querySelector<HTMLElement>(`[data-product-photo="${slug}"] img`) }); };
  const buy = () => { if (ready()) { addToBag({ slug, size: size || undefined, qty }); router.push("/checkout"); } };
  const order = (e: MouseEvent) => { if (!ready()) e.preventDefault(); };

  if (soldOut) return (
    <div className="mt-7">
      <p className="font-semibold">Sold out just now.</p>
      <a href={stockEnquiry(name)} target="_blank" rel="noopener noreferrer" className="btn btn-gold facet mt-5">Ask when it is back</a>
    </div>
  );

  return (
    <div className="mt-7">
      {sizes && (
        <fieldset aria-describedby={`${id}-note`}>
          <legend className="field-label">Bangle size</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {sizes.map((s, i) => (
              <label key={s} className="choice min-w-16 text-center font-semibold tabular-nums">
                <input id={`${id}-${i}`} type="radio" name={`${id}-size`} value={s} checked={size === s} onChange={() => setSize(s)} />{s}
              </label>
            ))}
          </div>
          <p id={`${id}-note`} role={asked && missing ? "alert" : undefined} className={`mt-3 text-[0.9375rem] ${asked && missing ? "font-semibold text-[#a3183a]" : "text-ink/75"}`}>{asked && missing ? "Choose a size first" : "Across the inside: 2.4 is 57 mm, 2.6 is 60 mm, 2.8 is 64 mm."}</p>
        </fieldset>
      )}
      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-4">
        <Stepper qty={qty} name={name} onChange={setQty} />
        <Magnetic><button type="button" onClick={put} className="btn btn-wine facet min-w-40">{added ? "Added to tray" : "Add to tray"}</button></Magnetic>
        <button type="button" onClick={buy} className="btn btn-gold facet min-w-40">Buy now</button>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
        <a href={pieceOrder({ name, price }, qty, size || undefined)} target="_blank" rel="noopener noreferrer" onClick={order} className="thread">Order on WhatsApp</a>
        <SaveButton slug={slug} name={name} label />
        {!brief && <ShareButton name={name} />}
        {onTray && <button type="button" onClick={openTray} className="thread">Open my tray</button>}
      </div>
      {!brief && <p className="mt-6 max-w-[46ch] text-[0.9375rem] text-ink/80">Delivery {formatPrice(store.delivery.fee)}, free from {formatPrice(store.delivery.freeAbove)}. Or collect it from the <Link href="/visit" className="thread">shop in Erode</Link>.</p>}
    </div>
  );
}
