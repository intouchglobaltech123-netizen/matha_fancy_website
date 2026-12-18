"use client";

import { useEffect, useRef, useState } from "react";
import type { PieceCard } from "@/controllers/catalogue.controller";
import { flyToBag } from "@/lib/fly";
import { addToBag } from "@/lib/shop-state";
import { announce } from "@/views/layout/Announcer";

/** Adds a piece, sends its photo to the tray, and reports "added" for a moment so the button can say so. */
export function useAdd() {
  const [added, setAdded] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const add = (piece: Pick<PieceCard, "slug" | "name">, options: { size?: string; qty?: number; photo?: HTMLElement | null } = {}) => {
    const { size, qty = 1, photo } = options;
    addToBag({ slug: piece.slug, size, qty });
    flyToBag(photo);
    announce(`${piece.name} added to your tray`);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1800);
  };
  return { added, add };
}
