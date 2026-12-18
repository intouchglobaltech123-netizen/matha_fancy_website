import Image from "next/image";
import Link from "next/link";
import { generalEnquiry, mapsLink } from "@/controllers/enquiry.controller";
import { shop } from "@/models/shop.model";
import { Magnetic } from "@/views/motion/Magnetic";
import { OpenNow } from "@/views/ui/OpenNow";

export function VisitView() {
  return (
    <div className="relative overflow-hidden bg-night">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[80svh] [mask-image:linear-gradient(#000_55%,transparent)] lap:left-[38%] lap:h-svh">
        <Image src="/hero/haram.avif" alt="" fill preload sizes="(min-width: 900px) 70vw, 100vw" className="object-cover opacity-70 lap:opacity-100 lap:[mask-image:linear-gradient(90deg,transparent,#000_30%)]" />
      </div>
      <section className="gutter relative flex min-h-svh flex-col justify-end pb-16 pt-32 lap:justify-center lap:pb-0">
        <h1 className="text-hero lap:max-w-[40vw]">1023, Brough Road</h1>
        <address className="mt-6 text-lede not-italic text-mist">{shop.address.line2}, {shop.address.region}</address>
        <p className="mt-2 text-lede"><OpenNow /></p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Magnetic><a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold facet">Get directions</a></Magnetic>
          <a href={`tel:+${shop.whatsapp}`} className="thread">Call {shop.phoneDisplay}</a>
        </div>
      </section>
      <section className="gutter relative grid gap-14 pb-28 pt-10 lap:grid-cols-2 lap:gap-[8vw] lap:pb-40 lap:pt-24">
        <div>
          <h2 className="max-w-[14ch] text-title">Can&rsquo;t come in? Order from home.</h2>
        </div>
        <div className="max-w-[52ch] text-lede text-mist lap:pt-3">
          <p>Fill your tray, give us your address and send the order on WhatsApp. The shop checks stock and replies to confirm before you pay anything.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-porcelain">
            <Link href="/collections" className="btn btn-gold facet">Shop the collection</Link>
            <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="thread">Ask a question instead</a>
          </div>
        </div>
      </section>
    </div>
  );
}
