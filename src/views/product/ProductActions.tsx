"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type MouseEvent } from "react";
import { pieceOrder, priceEnquiry, stockEnquiry } from "@/controllers/enquiry.controller";
import { addToBag, useBagLines } from "@/lib/shop-state";
import { openTray } from "@/views/layout/Tray";
import { SaveButton } from "@/views/shop/SaveButton";
import { Stepper } from "@/views/shop/Stepper";
import { useAdd } from "@/views/shop/useAdd";
import { ShareButton } from "./ShareButton";

type Props = { slug: string; name: string; price: number; sizes?: readonly string[]; soldOut?: boolean; askPrice?: boolean; /** for the quick view: only what is needed to buy */ brief?: boolean };

export function ProductActions({ slug, name, price, sizes, soldOut, askPrice, brief = false }: Props) {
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

  if (askPrice) return (
    <div className="mt-7">
      <p>The price of this piece changes with the design. Ask us and we will reply on WhatsApp.</p>
      <a href={priceEnquiry(name)} target="_blank" rel="noopener noreferrer" className="btn btn-gold facet mt-5">Ask price on WhatsApp</a>
      <div className="mt-4"><SaveButton slug={slug} name={name} label /></div>
    </div>
  );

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
      <div className={brief ? "mt-7 flex flex-wrap items-center gap-4" : "mt-6"}>
        <div className={brief ? "" : "flex items-center gap-4"}>{!brief && <span className="field-label">Quantity</span>}<Stepper qty={qty} name={name} onChange={setQty} /></div>
        {/* On a phone the two buttons stay under the thumb, at the foot of the screen. */}
        <div className={brief ? "flex flex-wrap gap-4" : "z-30 flex gap-3 max-lap:fixed max-lap:inset-x-0 max-lap:bottom-0 max-lap:border-t max-lap:border-gold max-lap:bg-porcelain max-lap:px-4 max-lap:py-3 lap:mt-6 lap:max-w-[36rem]"}>
        <button type="button" onClick={put} className={`btn btn-wine facet ${brief ? "min-w-40" : "flex-1 !px-4 lap:min-h-15 lap:text-lg"}`}>{added ? "Added to tray" : "Add to tray"}</button>
        <button type="button" onClick={buy} className={`btn btn-gold facet ${brief ? "min-w-40" : "flex-1 !px-4 lap:min-h-15 lap:text-lg"}`}>Buy now</button>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
        <a href={pieceOrder({ name, price }, qty, size || undefined)} target="_blank" rel="noopener noreferrer" onClick={order} className="thread">Order on WhatsApp</a>
        <SaveButton slug={slug} name={name} label />
        {!brief && <ShareButton name={name} />}
        {onTray && <button type="button" onClick={openTray} className="thread">Open my tray</button>}
      </div>
    </div>
  );
}
