"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { signal, when } from "@/lib/intro";
import { lotusCurtain, sikkuKolam } from "@/lib/kolam";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { shop } from "@/models/shop.model";

const LONGEST_WAIT = 5;
/** Length given to every line. GSAP rounds a dash offset to whole pixels, so it has to be a large number to move smoothly. */
const WHOLE = 4000;
const kolam = sikkuKolam(3);

/** The welcome drawn at every Tamil doorstep. Dots first, then one white line; then the door opens as a lotus. */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") { signal("open"); return; }
    lockScroll();
    let heroReady = false, drawn = false;

    const open = () => {
      if (!heroReady || !drawn) return;
      drawn = false;
      const curtain = { open: 0 }, box = root.current!;
      gsap.timeline({ onComplete: () => { delete html.dataset.intro; } })
        .to("[data-words]", { opacity: 0, y: 14, duration: 0.3, ease: "power2.in" })
        .to("[data-kolam]", { rotation: 45, scale: 1.7, opacity: 0, duration: 1.1, ease: "power2.in" }, 0.05)
        .to(curtain, { open: 1, duration: 1.25, ease: "power3.inOut", onUpdate: () => { box.style.clipPath = lotusCurtain(window.innerWidth, window.innerHeight, curtain.open); } }, 0.25)
        .add(() => { unlockScroll(); signal("open"); }, 0.75);
    };
    const drawing = gsap.timeline({ paused: true })
      .fromTo("[data-dot]", { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.7, ease: "sine.out", stagger: { amount: 0.8, from: "center", grid: "auto" } }, 0.15)
      .to("[data-line]", { opacity: 1, duration: 0.3, ease: "none" }, 0.85)
      .fromTo("[data-line]", { strokeDashoffset: WHOLE }, { strokeDashoffset: 0, duration: 2.6, ease: "sine.inOut" }, 0.85)
      .fromTo("[data-words] > *", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1, stagger: 0.25, ease: "sine.out" }, 2.3)
      .add(() => { drawn = true; open(); }, "+=0.2");
    // The page is busy loading behind this. A late frame carries on from where the hand was, instead of jumping ahead.
    const draw = (_: number, delta: number) => {
      drawing.time(Math.min(drawing.duration(), drawing.time() + Math.min(delta, 34) / 1000));
      if (drawing.progress() === 1) gsap.ticker.remove(draw);
    };
    gsap.ticker.add(draw);
    const stop = when("ready", () => { heroReady = true; open(); });
    const giveUp = gsap.delayedCall(LONGEST_WAIT, () => { heroReady = true; open(); });
    return () => { stop(); giveUp.kill(); gsap.ticker.remove(draw); unlockScroll(); };
  }, { scope: root });

  const half = kolam.size / 2;
  return (
    <div ref={root} aria-hidden className="loader fixed inset-0 z-[85] place-content-center justify-items-center bg-kaavi bg-[radial-gradient(circle_at_50%_42%,#6b1830,transparent_60%)] text-porcelain">
      <svg data-kolam viewBox={`${-half} ${-half} ${kolam.size} ${kolam.size}`} className="w-[min(74vw,52svh)] overflow-visible">
        {kolam.lines.map((line) => <path key={line} data-line opacity="0" d={line} pathLength={WHOLE} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray={WHOLE} strokeDashoffset={WHOLE} />)}
        {kolam.dots.map(([x, y]) => <circle key={`${x} ${y}`} data-dot opacity="0" cx={x} cy={y} r="9" fill="currentColor" />)}
      </svg>
      <div data-words className="mt-[5svh] text-center">
        <p lang="ta" className="opacity-0 font-tamil text-3xl lap:text-4xl">வணக்கம்</p>
        <p className="mt-2 opacity-0 font-display text-xl lap:text-2xl">{shop.name}, {shop.address.line2.split(", ").at(-1)}</p>
      </div>
    </div>
  );
}
