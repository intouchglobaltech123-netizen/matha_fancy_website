import Image from "next/image";
import Link from "next/link";
import { cutoutOf } from "@/controllers/catalogue.controller";
import { shop } from "@/models/shop.model";

const panel = "relative flex min-h-[29rem] flex-col justify-end overflow-hidden p-7 text-porcelain lap:min-h-[32rem] lap:p-12";

/** Two ways on: the bridal sets, and the shop's own reels. */
export function Doors() {
  return (
    <section aria-label="Bridal sets and reels" className="relative z-10 grid bg-night lap:grid-cols-[1.35fr_1fr]">
      <div className={`${panel} bg-[radial-gradient(ellipse_at_70%_40%,#6b1830,#3f0c1c_50%,#2a0612)]`}>
        <Image src={cutoutOf("kalyana-bridal-set")} alt="" width={1200} height={1500} sizes="(min-width: 900px) 36vw, 70vw" className="absolute right-[-4%] top-5 h-[56%] w-auto object-contain drop-shadow-[0_24px_24px_rgb(0_0_0/0.45)] lap:right-[4%] lap:top-[6%] lap:h-[88%]" />
        <h2 className="relative max-w-[9ch] text-title">Bridal, head to waist</h2>
        <p className="relative mt-3 max-w-[30ch] text-lede">Haram, choker, jhumkas, bangles and oddiyanam that match.</p>
        <p className="relative mt-6"><Link href="/collections#bridal" className="btn btn-gold facet">See bridal sets</Link></p>
      </div>
      <div className={panel}>
        <Image src="/hero/haram.avif" alt="" fill sizes="(min-width: 900px) 43vw, 100vw" className="object-cover [mask-image:linear-gradient(#000_20%,transparent_72%)]" />
        <h2 className="relative text-title">Watch our reels</h2>
        <p className="relative mt-3 max-w-[32ch] text-lede text-mist">New pieces, shown on our own pages.</p>
        <p className="relative mt-6 flex flex-wrap gap-3">
          <a href={shop.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-gold facet">Instagram</a>
          <a href={shop.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-line facet">YouTube</a>
        </p>
      </div>
    </section>
  );
}
