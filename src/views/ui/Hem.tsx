import { useId } from "react";

/** A hem of lotus petals, like the border of a silk saree. `up` points the petals the other way. */
export function Hem({ up = false }: { up?: boolean }) {
  const id = useId();
  return (
    <svg aria-hidden className={`block h-5 w-full bg-[linear-gradient(90deg,#b07d2b,#f0d08a_50%,#b07d2b)] ${up ? "rotate-180" : ""}`}><defs><pattern id={id} width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="scale(0.5556)"><path d="M0 36V29C7 28 14 20 18 7c4 13 11 21 18 22v7Z" fill="#2a0612" /><path d="M18 17c2 5 4 8 7 11-3 1-5 1-7 4-2-3-4-3-7-4 3-3 5-6 7-11Z" fill="#c9973f" /><circle cx="0" cy="18" r="2" fill="#2a0612" /><circle cx="36" cy="18" r="2" fill="#2a0612" /></pattern></defs><rect width="100%" height="20" fill={`url(#${id})`} /></svg>
  );
}
