"use client";

import { useRef } from "react";
import { GlQuad, loadBitmap } from "@/lib/gl-quad";
import { gsap, prefersLessMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { hasPassed, signal, when } from "@/lib/intro";
import { pendantShader } from "./pendant.shader";

/** The ruby's place in the cut-out picture, as fractions of it. */
const GEM = { x: 0.5065, y: 0.5731 };

/** Draws over the whole first screen; the still picture underneath sets its place and size, so CSS stays in charge of layout. */
export function PendantStage({ className }: { className: string }) {
  const still = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const replay = useRef<() => void>(() => {});

  useGSAP((_, contextSafe) => {
    if (prefersLessMotion()) { signal("ready"); return; }
    const abort = new AbortController(), picture = still.current!, el = canvas.current!, section = el.closest("section")!;
    const state = { drop: 1, lock: 1, ring: 0, x: 0, y: 0, dive: 0 };
    const hang = { angle: 0, speed: 0 };
    let quad: GlQuad | null = null, visible = true, last = 0, stopWaiting = () => {};
    let place = { at: [0, 0] as [number, number], size: 0.8 };

    const measure = () => {
      const box = el.getBoundingClientRect(), pic = picture.getBoundingClientRect();
      if (!box.height) return;
      place = { size: pic.height / box.height, at: [(pic.left + pic.width * GEM.x - box.left - box.width / 2) / box.height, -(pic.top + pic.height * GEM.y - box.top - box.height / 2) / box.height] };
    };
    const play = contextSafe!(() => {
      gsap.killTweensOf(state, "drop,lock,ring");
      Object.assign(state, { drop: 0, lock: 0, ring: 0 });
      gsap.timeline()
        .to(state, { drop: 1, duration: 1.15, ease: "power2.in" }, 0.1)
        .to(state, { lock: 1, duration: 0.1, ease: "none", onStart: () => { hang.speed += 0.16; } })
        .to(state, { ring: 1, duration: 1.7, ease: "power2.out" }, "<");
    });
    replay.current = play;

    const draw = (time: number) => {
      const step = Math.min(0.033, Math.max(0.001, time - last));
      last = time;
      if (!quad || !visible) return;
      // A damped pendulum: the cursor and the scroll push it, the chain brings it back.
      hang.speed += (-26 * hang.angle - 2.3 * hang.speed) * step;
      hang.angle += hang.speed * step;
      quad.resize(1.75);
      const turning = Math.sin(state.dive * Math.PI) * -0.62, calm = 1 - state.dive, look = 1 - 0.6 * state.dive;
      quad.draw({
        uTime: time, uAt: place.at, uSize: place.size, uMouse: [state.x, state.y],
        uSwing: hang.angle * calm, uTurn: [(state.x * 0.42 + Math.sin(time * 0.55) * 0.13) * look + hang.angle * 1.6 * calm + turning, state.y * 0.16 * look],
        uDrop: state.drop, uLock: state.lock, uRing: state.ring, uDive: state.dive, uZoom: 1 + Math.pow(state.dive, 1.7) * 2.5,
      });
    };

    Promise.all(["empty", "ruby"].map((name) => loadBitmap(`/pendant/${name}.webp`, abort.signal)))
      .then(([empty, ruby]) => {
        if (abort.signal.aborted) return;
        quad = GlQuad.create(el, pendantShader, true);
        if (!quad) return;
        quad.texture("uEmpty", empty);
        quad.texture("uRuby", ruby);
        empty.close(); ruby.close();
        // Behind the curtain the setting waits empty, held to one side. When it opens, the pendant swings in and the stone falls.
        if (!hasPassed("open")) {
          Object.assign(state, { drop: 0, lock: 0 });
          hang.angle = 0.1;
          const hold = () => { hang.angle = 0.1; hang.speed = 0; };
          gsap.ticker.add(hold);
          const stop = when("open", () => { gsap.ticker.remove(hold); play(); });
          stopWaiting = () => { stop(); gsap.ticker.remove(hold); };
        }
        measure();
        gsap.ticker.add(draw);
        el.style.opacity = "1";
        picture.style.opacity = "0";
      })
      .catch(() => { /* the still picture stays */ })
      .finally(() => { if (!abort.signal.aborted) signal("ready"); });

    const x = gsap.quickTo(state, "x", { duration: 1.1, ease: "power3" }), y = gsap.quickTo(state, "y", { duration: 1.1, ease: "power3" });
    let lastX = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x((e.clientX / window.innerWidth) * 2 - 1); y((e.clientY / window.innerHeight) * 2 - 1);
      hang.speed += gsap.utils.clamp(-0.03, 0.03, (e.clientX - lastX) / -9000);
      lastX = e.clientX;
    };
    window.addEventListener("pointermove", move, { passive: true });
    // No cursor: the lamp wanders by itself, and a breeze keeps the chain moving.
    const drift = window.matchMedia("(hover: none)").matches
      ? gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 3.5, ease: "sine.inOut" } }).fromTo(state, { x: -0.6, y: -0.5 }, { x: 0.6, y: 0.1, onStart: () => { hang.speed += 0.05; } }).to(state, { x: -0.2, y: 0.5 })
      : null;

    ScrollTrigger.create({ trigger: section, start: "top top", end: () => `+=${section.offsetHeight - 2 * window.innerHeight}`, onUpdate: (self) => { state.dive = self.progress; }, onRefresh: (self) => { state.dive = self.progress; } });
    const size = new ResizeObserver(measure);
    size.observe(el); size.observe(picture);
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    watcher.observe(el);

    return () => {
      abort.abort();
      stopWaiting();
      drift?.kill();
      size.disconnect(); watcher.disconnect();
      gsap.ticker.remove(draw);
      window.removeEventListener("pointermove", move);
      quad?.destroy();
    };
  });

  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 z-20 size-full opacity-0" />
      <div className={`absolute z-20 aspect-[753/1002] ${className}`}>
        {/* Already cut and sized, so it skips next/image. This is the LCP image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={still} src="/pendant/ruby.webp" width={753} height={1002} alt="Temple pendant in gold with twin peacocks, a ring of kemp stones, pearl drops and a ruby at the centre" fetchPriority="high" className="size-full" />
        <button type="button" onClick={() => replay.current()} data-cursor="Drop" aria-label="Drop the ruby into its setting again" className="absolute left-[38%] top-[45%] h-[24%] w-[26%] rounded-full motion-reduce:hidden" />
      </div>
    </>
  );
}
