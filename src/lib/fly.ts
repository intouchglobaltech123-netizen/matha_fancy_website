import { gsap, prefersLessMotion } from "@/lib/gsap";

/** Sends a copy of the photo across the screen onto the tray in the name bar. */
export function flyToBag(from: HTMLElement | null | undefined) {
  const target = document.querySelector("[data-bag-icon]");
  if (!from || !target || prefersLessMotion()) return;
  const a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
  if (!a.width) return;
  const ghost = from.cloneNode(true) as HTMLElement;
  Object.assign(ghost.style, { position: "fixed", inset: "auto", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, zIndex: "80", pointerEvents: "none", objectFit: "cover", margin: "0", transform: "none" });
  ghost.setAttribute("aria-hidden", "true");
  document.body.append(ghost);
  gsap.timeline({ onComplete: () => ghost.remove() })
    .to(ghost, { x: b.left + b.width / 2 - a.left - a.width / 2, duration: 0.85, ease: "power2.in" }, 0)
    .to(ghost, { y: b.top + b.height / 2 - a.top - a.height / 2, duration: 0.85, ease: "power3.out" }, 0)
    .to(ghost, { scale: 24 / a.width, rotation: 14, borderRadius: "50%", duration: 0.85, ease: "power2.inOut" }, 0)
    .to(ghost, { opacity: 0, duration: 0.15 }, 0.75)
    .fromTo(target, { scale: 1 }, { scale: 1.35, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, 0.8);
}
