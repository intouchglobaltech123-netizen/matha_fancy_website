"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  { title: "Mullai Necklace", line: "A fringe of golden buds for silk and cotton alike.", image: "/photos/extra/mullai-necklace-3.webp", href: "/jewellery/mullai-necklace" },
  { title: "Red Jhumka with Ear Chain", line: "New in: full jhumkas with their own mattal chain.", image: "/photos/red-jhumka-ear-chain.webp", href: "/jewellery/red-jhumka-ear-chain" },
  { title: "Pachai Kal Bangles", line: "Green and white stones on a slim gold band.", image: "/photos/emerald-stone-bangles.webp", href: "/jewellery/emerald-stone-bangles" },
  { title: "Mayil Chandbali", line: "A peacock in a crescent moon, with pearls below.", image: "/photos/mayil-chandbali.webp", href: "/jewellery/mayil-chandbali" },
];

/** A slow slideshow of the newest pieces, with arrows and a pause button. */
export function Showcase() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAt((a) => (a + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, [playing]);
  const go = (by: number) => { setPlaying(false); setAt((a) => (a + by + slides.length) % slides.length); };
  const slide = slides[at];
  return (
    <section aria-roledescription="carousel" aria-label="New collection" className="gutter relative z-10 bg-porcelain pb-16 text-ink lap:pb-20">
      <div className="relative mx-auto grid max-w-[80rem] overflow-hidden bg-[radial-gradient(ellipse_at_30%_30%,#6b1830,#3f0c1c_60%,#2a0612)] text-porcelain sm:grid-cols-[1fr_1fr] lap:grid-cols-[1.1fr_1fr]">
        <div aria-live="polite" className="flex flex-col justify-center p-7 sm:p-10 lap:p-14">
          <p className="font-display text-xl italic text-gild">New collection</p>
          <h2 key={slide.title} className="mt-2 animate-[rise_0.6s_var(--ease-silk)] text-title">{slide.title}</h2>
          <p key={slide.line} className="mt-3 max-w-[34ch] animate-[rise_0.7s_var(--ease-silk)] text-lede text-mist">{slide.line}</p>
          <p className="mt-7"><Link href={slide.href} className="btn btn-gold facet">Shop now</Link></p>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid size-11 place-items-center rounded-full border border-gild/70 text-gild hover:bg-gild hover:text-wine">‹</button>
            <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid size-11 place-items-center rounded-full border border-gild/70 text-gild hover:bg-gild hover:text-wine">›</button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause the slideshow" : "Play the slideshow"} className="grid size-11 place-items-center text-gild">{playing ? "❚❚" : "▶"}</button>
            <ol className="ml-2 flex gap-2">{slides.map((s, i) => <li key={s.title}><button type="button" aria-label={`Slide ${i + 1}: ${s.title}`} aria-current={i === at} onClick={() => { setPlaying(false); setAt(i); }} className={`block h-1.5 rounded-full transition-all ${i === at ? "w-8 bg-gild" : "w-3 bg-porcelain/40"}`} /></li>)}</ol>
          </div>
        </div>
        <Link href={slide.href} tabIndex={-1} aria-hidden className="relative block aspect-[4/5] sm:aspect-auto sm:min-h-[30rem]">
          {slides.map((s, i) => <Image key={s.image} src={s.image} alt="" fill sizes="(min-width: 640px) 45vw, 100vw" className={`object-cover transition-opacity duration-1000 ${i === at ? "opacity-100" : "opacity-0"}`} />)}
        </Link>
      </div>
    </section>
  );
}
