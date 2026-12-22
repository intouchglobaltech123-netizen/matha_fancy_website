import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/controllers/catalogue.controller";
import { archClip } from "@/lib/arch";
import { LotusEdge } from "./LotusEdge";

/** Five doors into the shop. Slides up over the pendant while it is still on screen. */
export function Families({ rooms }: { rooms: Room[] }) {
  return (
    <section aria-labelledby="families" className="gutter relative z-10 sliding-sheet motion-safe:-mt-[100svh] pb-16 pt-14 text-ink lap:pb-24 lap:pt-20">
      <LotusEdge />
      <h2 id="families" className="text-title">What are you looking for?</h2>
      <ul className="mt-10 grid grid-cols-3 gap-x-3 gap-y-8 lap:mt-14 lap:grid-cols-5 lap:gap-x-6">
        {rooms.slice(0, 5).map((room) => (
          <li key={room.id}>
            <Link href={`/collections#${room.id}`} className="group block text-center">
              <span className="relative block aspect-[3/4] overflow-hidden bg-blush" style={{ clipPath: archClip }}>
                <Image src={room.pieces[0].image} alt="" fill sizes="(min-width: 900px) 18vw, 30vw" className="object-cover transition-transform duration-[1.2s] ease-silk group-hover:scale-110" />
              </span>
              <span className="mt-4 block font-display text-xl leading-tight lap:text-2xl">{room.name}</span>
              <span lang="ta" className="mt-1 block font-tamil text-[0.9375rem] text-kaavi">{room.tamil}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
