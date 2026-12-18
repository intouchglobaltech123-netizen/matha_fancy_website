"use client";

import { useRef } from "react";
import { gsap, media, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Room the edge needs above the sheet, in pixels. */
const HEIGHT = 240;

/**
 * The top edge of the sheet that covers the pendant: a row of gold-trimmed lotus cusps,
 * raised in one wide arch. The arch settles flat as the sheet reaches the top of the screen.
 */
export function LotusEdge() {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(media.motion, () => {
      const svg = root.current!, [fill, rim, inner, beads] = Array.from(svg.children) as SVGPathElement[];
      let progress = 0;
      const draw = () => {
        const w = svg.clientWidth, big = w >= 900, count = Math.max(7, Math.round(w / (big ? 104 : 56)) | 1), step = w / count, tall = step * 0.46;
        const rise = (big ? 150 : 84) * (1 - progress), y = (x: number) => HEIGHT - 12 - rise * Math.sin((Math.PI * x) / w);
        let line = `M0 ${y(0).toFixed(1)}`, dots = "";
        for (let i = 0; i < count; i++) {
          const a = i * step, b = a + step, m = a + step / 2, top = y(m) - tall;
          line += `C${a.toFixed(1)} ${(y(a) - tall * 0.62).toFixed(1)} ${(m - step * 0.16).toFixed(1)} ${(top + tall * 0.34).toFixed(1)} ${m.toFixed(1)} ${top.toFixed(1)}`;
          line += `C${(m + step * 0.16).toFixed(1)} ${(top + tall * 0.34).toFixed(1)} ${b.toFixed(1)} ${(y(b) - tall * 0.62).toFixed(1)} ${b.toFixed(1)} ${y(b).toFixed(1)}`;
          dots += `M${m.toFixed(1)} ${(top + tall * 0.78).toFixed(1)}h0`;
        }
        fill.setAttribute("d", `${line}V${HEIGHT + 1}H0Z`);
        rim.setAttribute("d", line);
        inner.setAttribute("d", line);
        beads.setAttribute("d", dots);
      };
      const follow = (self: ScrollTrigger) => { progress = self.progress; draw(); };
      ScrollTrigger.create({ trigger: svg.parentElement, start: "top bottom", end: "top 12%", onUpdate: follow, onRefresh: follow });
      const size = new ResizeObserver(draw);
      size.observe(svg);
      return () => size.disconnect();
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <svg ref={root} aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ height: HEIGHT }} className="pointer-events-none absolute inset-x-0 bottom-full w-full motion-reduce:hidden">
      <path fill="rgb(243 227 191 / 0.997)" />
      <path stroke="#c9973f" strokeWidth="5" />
      <path stroke="#4f0f24" strokeWidth="1.5" transform="translate(0 9)" />
      <path stroke="#c9973f" strokeWidth="7" />
    </svg>
  );
}
