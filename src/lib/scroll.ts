import type Lenis from "lenis";

/** The one Lenis instance, so drawers and the loader can pause scrolling. */
let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => { lenis = instance; };
export const getLenis = () => lenis;
export const lockScroll = () => lenis?.stop();
/** Only once the last open drawer has closed. */
export const unlockScroll = () => { if (!document.querySelector("dialog[open]")) lenis?.start(); };
