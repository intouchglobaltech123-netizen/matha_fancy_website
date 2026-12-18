import Image from "next/image";
import Link from "next/link";
import { cutoutOf, getRooms } from "@/controllers/catalogue.controller";
import { archClip } from "@/lib/arch";
import { priceBands } from "@/models/store.model";

const rooms = getRooms();
const total = rooms.reduce((sum, room) => sum + room.pieces.length, 0);

/** The Shop menu on a desktop: a niche for every family, then the price bands. */
export function ShopPanel({ onPick }: { onPick: () => void }) {
  return (
    <div id="shop-panel" className="absolute inset-x-0 top-full max-h-[calc(100svh-7rem)] overflow-y-auto border-y border-gold/50 bg-wine text-porcelain shadow-[0_30px_50px_-20px_rgb(14_3_5/0.8)]" data-lenis-prevent>
      <div className="gutter mx-auto max-w-[92rem] animate-[rise_0.4s_var(--ease-silk)] pb-7 pt-8">
        <ul className="grid grid-cols-6 gap-x-5 xl:gap-x-8">
          {rooms.map((room) => (
            <li key={room.id}>
              <Link href={`/collections#${room.id}`} onClick={onPick} className="group block text-center">
                <span className="relative mx-auto block aspect-[4/5] w-full max-w-[10.5rem] bg-gold transition-colors duration-300 group-hover:bg-gild" style={{ clipPath: archClip }}>
                  <span className="absolute inset-[2px] bg-[radial-gradient(ellipse_at_50%_55%,#7a1d3a,#4f0f24_55%,#340a18)]" style={{ clipPath: archClip }}>
                    <Image src={cutoutOf(room.pieces[0].slug)} alt="" width={1200} height={1500} sizes="170px" className="absolute left-[9%] top-[14%] w-[82%] transition-transform duration-700 ease-silk group-hover:-translate-y-1 group-hover:scale-108" />
                  </span>
                </span>
                <span className="mt-3 block font-display text-xl leading-tight transition-colors group-hover:text-gild">{room.name}</span>
                <span lang="ta" className="mt-0.5 block font-tamil text-sm text-mist">{room.tamil}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-gold/35 pt-5">
          <ul aria-label="Shop by price" className="flex flex-wrap gap-2.5">
            {priceBands.slice(1).map((band) => <li key={band.id}><Link href={`/collections#${band.id}`} onClick={onPick} className="facet grid min-h-11 place-items-center bg-porcelain/10 px-5 font-medium transition-colors [--cut:0.5rem] hover:bg-gild hover:text-wine">{band.name}</Link></li>)}
          </ul>
          <Link href="/collections" onClick={onPick} className="btn btn-gold facet !min-h-11 !py-2">Shop all {total} pieces</Link>
        </div>
      </div>
    </div>
  );
}
