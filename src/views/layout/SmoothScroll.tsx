"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, prefersLessMotion, ScrollTrigger } from "@/lib/gsap";
import { getLenis, setLenis } from "@/lib/scroll";

/** Lenis drives the page; GSAP's ticker drives Lenis, so scroll and animation share one clock. */
export function SmoothScroll() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (prefersLessMotion()) return;
    const lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 0.95, anchors: { offset: -90 }, stopInertiaOnNavigate: true });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // A refresh or a fresh visit always opens at the top, never where the reader last stopped.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const toTop = () => { window.scrollTo(0, 0); getLenis()?.scrollTo(0, { immediate: true, force: true }); };
    toTop();
    window.addEventListener("pageshow", toTop);
    return () => window.removeEventListener("pageshow", toTop);
  }, []);

  // Every page change, back and forward too, starts at that page's top.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const lenis = getLenis();
    lenis?.resize();
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(refresh);
  }, [pathname]);

  return null;
}
