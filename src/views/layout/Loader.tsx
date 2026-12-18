"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { signal, when } from "@/lib/intro";
import { lotusCurtain, sikkuKolam } from "@/lib/kolam";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { shop } from "@/models/shop.model";

const LONGEST_WAIT = 4;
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
        .to("[data-kolam]", { rotation: 45, scale: 2.6, opacity: 0, duration: 1.1, ease: "power2.in" }, 0.05)
        .to(curtain, { open: 1, duration: 1.25, ease: "power3.inOut", onUpdate: () => { box.style.clipPath = lotusCurtain(window.innerWidth, window.innerHeight, curtain.open); } }, 0.25)
        .add(() => { unlockScroll(); signal("open"); }, 0.75);
    };
    gsap.timeline()
      .from("[data-dot]", { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2.5)", stagger: { amount: 0.4, from: "center", grid: "auto" } })
      .fromTo("[data-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: "power1.inOut" }, 0.3)
      .from("[data-words] > *", { opacity: 0, y: 14, duration: 0.6, stagger: 0.12, ease: "power2.out" }, 0.7)
      .add(() => { drawn = true; open(); }, "+=0.15");
    const stop = when("ready", () => { heroReady = true; open(); });
    const giveUp = gsap.delayedCall(LONGEST_WAIT, () => { heroReady = true; open(); });
    return () => { stop(); giveUp.kill(); unlockScroll(); };
  }, { scope: root });

  const half = kolam.size / 2;
  return (
    <div ref={root} aria-hidden className="loader fixed inset-0 z-[85] place-content-center justify-items-center bg-kaavi bg-[radial-gradient(circle_at_50%_42%,#6b1830,transparent_60%)] text-porcelain">
      <svg data-kolam viewBox={`${-half} ${-half} ${kolam.size} ${kolam.size}`} className="w-[min(74vw,52svh)] overflow-visible">
        {kolam.lines.map((line) => <path key={line} data-line d={line} pathLength={1} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset="1" />)}
        {kolam.dots.map(([x, y]) => <circle key={`${x} ${y}`} data-dot cx={x} cy={y} r="9" fill="currentColor" />)}
      </svg>
      <div data-words className="mt-[5svh] text-center">
        <p lang="ta" className="font-tamil text-3xl lap:text-4xl">வணக்கம்</p>
        <p className="mt-2 font-display text-xl lap:text-2xl">{shop.name}, {shop.address.line2.split(", ").at(-1)}</p>
      </div>
    </div>
  );
}
