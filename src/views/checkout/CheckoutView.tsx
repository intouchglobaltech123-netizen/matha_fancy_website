"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent, type HTMLAttributes } from "react";
import { findCode, totalsOf } from "@/controllers/bag.controller";
import { checkDetails, emptyDetails, makeOrder, orderLink, type Details } from "@/controllers/order.controller";
import { formatPrice } from "@/lib/format";
import { emptyBag, keepOrder, rememberMe, setQty, useBagLines, useMe } from "@/lib/shop-state";
import { store, type Fulfilment, type Payment } from "@/models/store.model";
import { Stepper } from "@/views/shop/Stepper";
import { Totals } from "@/views/shop/Totals";

type Field = { key: keyof Details; label: string; complete: string; mode?: HTMLAttributes<HTMLInputElement>["inputMode"]; type?: string; span?: boolean };
const person: Field[] = [
  { key: "name", label: "Name", complete: "name", span: true },
  { key: "phone", label: "Mobile number", complete: "tel", type: "tel", mode: "tel", span: true },
];
const place: Field[] = [
  { key: "address", label: "House number and street", complete: "street-address", span: true },
  { key: "town", label: "Town or city", complete: "address-level2" },
  { key: "pin", label: "PIN code", complete: "postal-code", mode: "numeric" },
];

export function CheckoutView() {
  const lines = useBagLines();
  const router = useRouter();
  const id = useId();
  const [how, setHow] = useState<Fulfilment>("delivery");
  const [pay, setPay] = useState<Payment>("upi");
  const me = useMe();
  const [typed, setTyped] = useState<Partial<Details>>({});
  const details: Details = { ...emptyDetails, ...me, ...typed };
  const [tried, setTried] = useState(false);
  const problems = tried ? checkDetails(details, how) : {};
  const [typedCode, setTypedCode] = useState("");
  const [code, setCode] = useState("");
  const [codeNote, setCodeNote] = useState("");
  const applyCode = () => { const found = findCode(typedCode); setCode(found?.code ?? ""); setCodeNote(!typedCode.trim() ? "" : found ? `${found.line} applied` : "This code does not work"); };
  const totals = totalsOf(lines, how, code);

  const change = (next: Fulfilment) => { setHow(next); setPay(store.payment[next][0].id); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const first = Object.keys(checkDetails(details, how))[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    const order = makeOrder(lines, how, pay, details, new Date(), code);
    // If the browser refuses to open WhatsApp here, the orders page asks for one more tap.
    const chat = window.open(orderLink(order), "_blank");
    if (chat) chat.opener = null;
    keepOrder({ ...order, sent: Boolean(chat) });
    rememberMe(details);
    setTyped({});
    emptyBag();
    setTried(false);
    router.push("/orders");
  };

  if (!lines.length) return (
    <section className="gutter min-h-svh bg-porcelain pb-28 pt-32 text-ink lap:pt-44">
      <h1 className="text-title">Your tray is empty</h1>
      <p className="mt-6 max-w-[40ch] text-lede">Add a piece and come back here to order it.</p>
      <Link href="/collections" className="btn btn-wine facet mt-8">Shop the collection</Link>
    </section>
  );

  const field = ({ key, label, complete, mode, type = "text", span }: Field) => (
    <div key={key} className={span ? "sm:col-span-2" : ""}>
      <label htmlFor={`${id}-${key}`} className="field-label">{label}</label>
      <input id={`${id}-${key}`} name={key} type={type} inputMode={mode} autoComplete={complete} value={details[key]} onChange={(e) => setTyped({ ...typed, [key]: e.target.value })} aria-invalid={Boolean(problems[key])} aria-describedby={problems[key] ? `${id}-${key}-why` : undefined} className="field mt-1 [color-scheme:light]" />
      {problems[key] && <p id={`${id}-${key}-why`} className="mt-1 text-[0.9375rem] font-semibold text-[#a3183a]">{problems[key]}</p>}
    </div>
  );

  return (
    <section className="gutter bg-porcelain pb-28 pt-32 text-ink lap:pb-40 lap:pt-40">
      <h1 className="text-title">Check out</h1>
      <form onSubmit={submit} noValidate className="mt-10 grid items-start gap-14 lap:mt-14 lap:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lap:gap-[6vw]">
        <div className="space-y-12">
          <fieldset>
            <legend className="font-display text-2xl">How you will get it</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {store.fulfilment.map((f) => (
                <label key={f.id} className="choice"><input type="radio" name={`${id}-how`} checked={how === f.id} onChange={() => change(f.id)} /><span className="block font-semibold">{f.name}</span><span className="mt-1 block text-[0.9375rem] text-ink/75">{f.line}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display text-2xl">Your details</legend>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {[...person, ...(how === "delivery" ? place : [])].map(field)}
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-note`} className="field-label">Note for the shop, if any</label>
                <textarea id={`${id}-note`} rows={2} value={details.note} onChange={(e) => setTyped({ ...typed, note: e.target.value })} placeholder="Wedding date, gift wrapping, a colour to match" className="field mt-1 [color-scheme:light] placeholder:text-ink/60" />
              </div>
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display text-2xl">How you will pay</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {store.payment[how].map((p) => (
                <label key={p.id} className="choice"><input type="radio" name={`${id}-pay`} checked={pay === p.id} onChange={() => setPay(p.id)} /><span className="block font-semibold">{p.name}</span><span className="mt-1 block text-[0.9375rem] text-ink/75">{p.line}</span></label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="lap:sticky lap:top-28">
          <div className="facet bg-wine p-7 text-porcelain [--cut:1.1rem] lap:p-9">
            <h2 className="text-2xl">Your order</h2>
            <ul className="mt-6 space-y-5">
              {lines.map(({ key, piece, size, qty, total }) => (
                <li key={key} className="flex items-center gap-4">
                  <span className="relative h-20 w-16 shrink-0 overflow-hidden"><Image src={piece.image} alt="" fill sizes="64px" className="object-cover" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-baseline justify-between gap-3"><span className="leading-tight">{piece.name}{size && <span className="field-label block">Size {size}</span>}</span><span className="tabular-nums">{formatPrice(total)}</span></p>
                    <div className="mt-2"><Stepper qty={qty} name={piece.name} onChange={(next) => setQty(key, next)} /></div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <label htmlFor={`${id}-code`} className="field-label">Discount code</label>
              <div className="mt-2 flex gap-2">
                <input id={`${id}-code`} value={typedCode} onChange={(e) => setTypedCode(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyCode(); } }} autoComplete="off" autoCapitalize="characters" placeholder="Enter code" className="min-w-0 flex-1 rounded-full border border-gold/60 bg-porcelain/10 px-4 py-2.5 uppercase text-porcelain outline-none placeholder:normal-case placeholder:text-porcelain/55 focus:border-gild" />
                <button type="button" onClick={applyCode} className="rounded-full bg-gild px-5 font-semibold text-night">Apply</button>
              </div>
              <p role="status" className="mt-2 min-h-6 text-[0.9375rem] text-mist">{codeNote}</p>
            </div>
            <div className="mt-4"><Totals {...totals} how={how} /></div>
            <button type="submit" className="btn btn-gold facet mt-7 w-full">Place order on WhatsApp</button>
            <p className="mt-4 text-[0.9375rem] text-mist">Opens WhatsApp with your order written out. Press send there. You pay only after the shop confirms.</p>
          </div>
        </div>
      </form>
    </section>
  );
}
