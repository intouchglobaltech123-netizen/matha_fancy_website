"use client";

import { useSyncExternalStore } from "react";

/** A list kept in the browser, shared by every component and every open tab. */
export function persistedList<T>(key: string) {
  const EMPTY: readonly T[] = [];
  const listeners = new Set<() => void>();
  let cache: { raw: string | null; items: readonly T[] } = { raw: null, items: EMPTY };

  const read = () => {
    let raw: string | null;
    try { raw = localStorage.getItem(key); } catch { return cache.items; }
    if (raw !== cache.raw) {
      let items = EMPTY;
      try { const saved: unknown = raw ? JSON.parse(raw) : null; if (Array.isArray(saved)) items = saved; } catch { /* unreadable: start again */ }
      cache = { raw, items };
    }
    return cache.items;
  };
  const write = (items: readonly T[]) => {
    const raw = JSON.stringify(items);
    // Storage can be full or blocked: the list then lives for this visit only.
    try { localStorage.setItem(key, raw); cache = { raw, items }; } catch { cache = { ...cache, items }; }
    listeners.forEach((run) => run());
  };
  const subscribe = (run: () => void) => {
    listeners.add(run);
    window.addEventListener("storage", run);
    return () => { listeners.delete(run); window.removeEventListener("storage", run); };
  };
  const useList = () => useSyncExternalStore(subscribe, read, () => EMPTY);

  return { read, write, useList };
}
