"use client";

import { store } from "@/models/store.model";

const step = "grid size-11 place-items-center text-xl leading-none transition-colors hover:bg-current/10 disabled:opacity-35";

export function Stepper({ qty, name, onChange }: { qty: number; name: string; onChange: (qty: number) => void }) {
  return (
    <div role="group" aria-label={`Quantity of ${name}`} className="facet inline-flex items-center bg-current/8 [--cut:0.5rem]">
      <button type="button" aria-label="One less" disabled={qty <= 1} onClick={() => onChange(qty - 1)} className={step}>&minus;</button>
      <span aria-live="polite" className="min-w-7 text-center font-semibold tabular-nums">{qty}</span>
      <button type="button" aria-label="One more" disabled={qty >= store.maxPerPiece} onClick={() => onChange(qty + 1)} className={step}>+</button>
    </div>
  );
}
