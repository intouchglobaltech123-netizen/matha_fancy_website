"use client";

import { toggleSaved, useSaved } from "@/lib/shop-state";
import { announce } from "@/views/layout/Announcer";

export function SaveButton({ slug, name, className = "", label = false }: { slug: string; name: string; className?: string; label?: boolean }) {
  const kept = useSaved().includes(slug);
  const press = () => { toggleSaved(slug); announce(kept ? `${name} removed from your wishlist` : `${name} added to your wishlist`); };
  return (
    <button type="button" aria-pressed={kept} aria-label={label ? undefined : `Add ${name} to your wishlist`} onClick={press} className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden className={`size-6 transition-transform duration-500 ease-silk ${kept ? "scale-110" : ""}`}>
        <path d="M12 20.5 3.8 12.2a5 5 0 0 1 0-7 4.9 4.9 0 0 1 7 0L12 6.4l1.2-1.2a4.9 4.9 0 0 1 7 0 5 5 0 0 1 0 7Z" fill={kept ? "var(--color-rose)" : "none"} stroke={kept ? "var(--color-rose)" : "currentColor"} strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      {label && (kept ? "In your wishlist" : "Wishlist")}
    </button>
  );
}
