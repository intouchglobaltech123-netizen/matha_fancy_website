"use client";

import { useSyncExternalStore } from "react";

let message = "";
const listeners = new Set<() => void>();
const subscribe = (run: () => void) => { listeners.add(run); return () => { listeners.delete(run); }; };

/** Says what just happened to people using a screen reader. */
export function announce(next: string) {
  message = message === next ? `${next}\u00a0` : next;
  listeners.forEach((run) => run());
}

export function Announcer() {
  return <p role="status" className="sr-only">{useSyncExternalStore(subscribe, () => message, () => "")}</p>;
}
