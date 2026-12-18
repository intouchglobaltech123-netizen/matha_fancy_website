import Image from "next/image";
import Link from "next/link";
import { getRooms } from "@/controllers/catalogue.controller";
import { priceBands } from "@/models/store.model";

const rooms = getRooms();
const item = "flex items-baseline justify-between gap-6 border-b border-porcelain/12 py-2.5 transition-colors hover:text-gild";

/** The Shop menu on a desktop: every family, and the price bands. */
export function ShopPanel({ onPick }: { onPick: () => void }) {
  return (
    <div id="shop-panel" className="absolute inset-x-0 top-full border-y border-gold/50 bg-wine text-porcelain shadow-[0_30px_50px_-20px_rgb(14_3_5/0.8)]">
      <div className="gutter grid animate-[rise_0.4s_var(--ease-silk)] grid-cols-[1.7fr_1fr_1.1fr] gap-14 py-9">
        <div>
          <p className="font-display text-xl text-gild">By type</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-10">
            {rooms.map((room) => <li key={room.id}><Link href={`/collections#${room.id}`} onClick={onPick} className={item}>{room.name}<span lang="ta" className="font-tamil text-sm text-mist">{room.tamil}</span></Link></li>)}
          </ul>
        </div>
        <div>
          <p className="font-display text-xl text-gild">By price</p>
          <ul className="mt-3">{priceBands.slice(1).map((band) => <li key={band.id}><Link href={`/collections#${band.id}`} onClick={onPick} className={item}>{band.name}</Link></li>)}</ul>
        </div>
        <Link href="/collections#bridal" onClick={onPick} className="group relative block overflow-hidden bg-blush">
          <Image src="/photos/kalyana-bridal-set.webp" alt="" fill sizes="360px" className="object-cover transition-transform duration-[0.9s] ease-silk group-hover:scale-105" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine to-transparent px-5 pb-4 pt-14 font-display text-2xl">Bridal sets</span>
        </Link>
      </div>
    </div>
  );
}
