"use client";

import Link from "next/link";
import { useRef } from "react";
import { lowestPrice } from "@/controllers/catalogue.controller";
import { formatPrice } from "@/lib/format";
import { gsap, media, useGSAP } from "@/lib/gsap";
import { when } from "@/lib/intro";
import { Magnetic } from "@/views/motion/Magnetic";
import { PendantStage } from "./PendantStage";

/**
 * SCROLL SCENE 1. The pendant hangs between two halves of the headline. Scrolling parts the words,
 * turns the pendant and brings the ruby close. The shop then slides up over it, so the screen is never empty.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(media.motion, () => {
      const arrive = gsap.timeline({ paused: true })
        .from("[data-word] > span", { yPercent: 140, duration: 1.25, stagger: 0.12, ease: "expo.out" }, 0.1)
        .from("[data-arrive]", { y: 26, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out" }, 0.75);
      const stop = when("open", () => arrive.play());
      const part = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${root.current!.offsetHeight - 2 * window.innerHeight}`, scrub: true } })
        .to("[data-copy]", { opacity: 0, y: -50, duration: 0.22 }, 0)
        .set({}, {}, 1);
      // The stage lights go down as the shop rises over it.
      gsap.fromTo("[data-dusk]", { opacity: 0 }, { opacity: 0.72, ease: "none", scrollTrigger: { trigger: root.current, start: () => `top+=${root.current!.offsetHeight - 2 * window.innerHeight} top`, end: () => `+=${window.innerHeight}`, scrub: true } });
      const words = gsap.utils.toArray<HTMLElement>("[data-word]", root.current);
      words.forEach((word, i) => part.to(word, { xPercent: i ? 75 : -75, opacity: 0, duration: 0.5, ease: "power1.in" }, 0));
      return stop;
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="relative h-[310svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden bg-night bg-[radial-gradient(ellipse_75%_70%_at_50%_42%,#6b1830,#3a0a1a_45%,#0e0305_88%)]">
        <h1 className="absolute inset-x-0 top-[54svh] z-10 text-center text-hero leading-[0.98] wide:gutter wide:top-1/2 wide:flex wide:-translate-y-1/2 wide:justify-between wide:text-left wide:text-hero-wide">
          <span data-word className="block overflow-hidden whitespace-nowrap pb-[0.16em] pl-[0.06em]"><span className="block">One gram</span></span>{" "}
          <span data-word className="-mt-[0.16em] block overflow-hidden whitespace-nowrap pb-[0.16em] wide:mr-[3vw] wide:mt-0"><span className="block">of gold</span></span>
        </h1>
        <PendantStage className="left-1/2 top-[6svh] h-[48svh] -translate-x-1/2 wide:top-[49svh] wide:h-[min(84svh,48vw)] wide:-translate-y-1/2" />
        <div data-dusk aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-wine opacity-0" />
        <div data-copy className="gutter absolute inset-x-0 bottom-[4svh] z-30 flex flex-col items-center gap-5 text-center wide:bottom-[6svh] wide:flex-row wide:items-end wide:justify-between wide:text-left">
          <p data-arrive className="max-w-[34ch] text-lede text-mist wide:max-w-[27ch]">Temple harams, jhumkas and bridal sets, made light enough to wear all day. From {formatPrice(lowestPrice)}.</p>
          <div data-arrive className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <Magnetic><Link href="/collections" className="btn btn-gold facet">Shop the collection</Link></Magnetic>
            <Link href="/visit" className="thread">Visit the shop</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
