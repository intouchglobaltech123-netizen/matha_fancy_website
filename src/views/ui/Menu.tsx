"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

type Option<T extends string> = { id: T; name: string };
type Props<T extends string> = { label: string; value: T; options: readonly Option<T>[]; onChange: (id: T) => void; /** open from the right edge on a phone */ end?: boolean };

/** A drop-down list in the site's own hand, with the keyboard behaviour of the browser's. */
export function Menu<T extends string>({ label, value, options, onChange, end = false }: Props<T>) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = options.find((o) => o.id === value)!;

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const show = () => { setActive(options.findIndex((o) => o.id === value)); setOpen(true); };
  const pick = (i: number) => { onChange(options[i].id); setOpen(false); };
  const key = (e: KeyboardEvent) => {
    if (e.key === "Tab") { setOpen(false); return; }
    const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!open) { if (move || e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } return; }
    if (move) setActive((a) => (a + move + options.length) % options.length);
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(options.length - 1);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape") setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={root} className="relative">
      <span id={`${id}-label`} className="sr-only">{label}</span>
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-activedescendant={open ? `${id}-${active}` : undefined} aria-label={`${label}: ${current.name}`} onClick={() => (open ? setOpen(false) : show())} onKeyDown={key} className={`facet flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left font-medium transition-colors duration-300 [--cut:0.6rem] sm:px-5 ${open ? "bg-wine text-porcelain" : "bg-ink/10 hover:bg-ink/16"}`}>
        <span className="truncate"><span aria-hidden className="mr-2 hidden font-normal opacity-65 xl:inline">{label}</span>{current.name}</span>
        <svg viewBox="0 0 16 16" aria-hidden className={`size-3.5 shrink-0 transition-transform duration-400 ease-silk ${open ? "rotate-180 text-gild" : ""}`}><path d="m2 5 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </button>
      {open && (
        <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className={`absolute top-[calc(100%+0.5rem)] z-40 w-max min-w-full animate-[rise_0.35s_var(--ease-silk)] bg-wine p-2 text-porcelain shadow-[0_26px_50px_-10px_rgb(42_6_18/0.6)] ring-1 ring-gold/60 sm:left-0 sm:right-auto ${end ? "right-0" : "left-0"}`}>
          {options.map((option, i) => {
            const chosen = option.id === value;
            return (
              <li key={option.id} id={`${id}-${i}`} role="option" aria-selected={chosen} onPointerEnter={() => setActive(i)} onClick={() => pick(i)} className={`flex min-h-12 cursor-pointer items-center justify-between gap-9 px-4 transition-colors duration-200 ${chosen ? "text-gild" : ""} ${i === active ? "bg-porcelain/10" : ""}`}>
                {option.name}
                <svg viewBox="0 0 16 16" aria-hidden className={`size-4 text-gild ${chosen ? "" : "opacity-0"}`}><path d="m2.5 8.500 3.500 3.500 7.500-8" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
