import Image from "next/image";
import Link from "next/link";
import { generalEnquiry, mapEmbed, mapsLink } from "@/controllers/enquiry.controller";
import { archClip } from "@/lib/arch";
import { shop } from "@/models/shop.model";
import { OpenNow } from "@/views/ui/OpenNow";
import { AskAhead } from "./AskAhead";

const row = "border-t border-ink/20 py-5 first:border-0 first:pt-0 last:pb-0";

export function VisitView() {
  return (
    <div className="bg-porcelain text-ink">
      <section className="gutter grid items-center gap-x-[6vw] gap-y-12 pb-16 pt-32 lap:pt-44 lap:min-h-svh lap:grid-cols-[1.1fr_0.9fr] lap:pb-14 lap:pt-36">
        <div>
          <p className="facet inline-block bg-wine px-5 py-2.5 font-medium text-porcelain [--cut:0.5rem]"><OpenNow /></p>
          <h1 className="mt-6 max-w-[11ch] text-hero leading-[1.02]">Come and try it on</h1>
          <p className="mt-6 max-w-[38ch] text-lede">See the colour in daylight, feel the weight, and match it to your saree at our shop on Brough Road, Erode.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wine facet">Get directions</a>
            <a href={`tel:+${shop.whatsapp}`} className="thread">Call {shop.phoneDisplay}</a>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[25rem] bg-gold lap:max-w-[min(30rem,62svh)]" style={{ clipPath: archClip }}>
          <div className="absolute inset-[5px] bg-night" style={{ clipPath: archClip }}><Image src="/hero/haram.avif" alt="Temple haram with green and ruby stones" fill preload sizes="(min-width: 900px) 30rem, 90vw" className="object-cover" /></div>
        </div>
      </section>

      <section aria-labelledby="find" className="gutter pb-20 lap:pb-28">
        <h2 id="find" className="text-title">Find us</h2>
        <div className="mt-8 grid gap-8 lap:grid-cols-[1fr_1.7fr] lap:gap-12">
          <dl>
            <div className={row}><dt className="font-display text-2xl">Address</dt><dd className="mt-1.5">{shop.address.line1}<br />{shop.address.line2}, {shop.address.region}</dd></div>
            <div className={row}><dt className="font-display text-2xl">Hours</dt><dd className="mt-1.5">{shop.hours.days}<br />{shop.hours.label}</dd></div>
            <div className={row}><dt className="font-display text-2xl">Phone and WhatsApp</dt><dd className="mt-1.5 flex flex-wrap gap-x-6 gap-y-2"><a href={`tel:+${shop.whatsapp}`} className="thread">{shop.phoneDisplay}</a><a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="thread">Message us</a></dd></div>
          </dl>
          <div className="relative min-h-[22rem] overflow-hidden border-[3px] border-gold bg-blush lap:min-h-[27rem]">
            <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-center"><svg viewBox="0 0 24 24" aria-hidden className="size-12 text-wine" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 21.500c4.700-5.200 7-8.900 7-12a7 7 0 1 0-14 0c0 3.100 2.300 6.800 7 12Z" /><circle cx="12" cy="9.500" r="2.500" /></svg><span className="font-display text-2xl">Matha Fancy, Brough Road</span><span className="thread">Open in Google Maps</span></a>
            <iframe src={mapEmbed()} title="Map of Matha Fancy, Brough Road, Erode" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
          </div>
        </div>
      </section>

      <section aria-labelledby="ahead" className="gutter pb-28 lap:pb-36">
        <div className="facet grid gap-x-16 gap-y-10 bg-[radial-gradient(ellipse_at_30%_20%,#6b1830,#3f0c1c_60%,#2a0612)] px-7 py-10 text-porcelain [--cut:1.4rem] lap:grid-cols-2 lap:px-14 lap:py-14">
          <div><h2 id="ahead" className="text-chapter">Tell us before you come</h2><p className="mt-3 max-w-[40ch] text-mist">Tap the heart on pieces you like, then send us the list. We will tell you if they are in stock.</p><AskAhead /></div>
          <div className="border-t border-gold/40 pt-10 lap:border-l lap:border-t-0 lap:pl-16 lap:pt-0"><h2 className="text-chapter">Can&rsquo;t come in?</h2><p className="mt-3 max-w-[40ch] text-mist">Order from home on WhatsApp. The shop checks stock and confirms before you pay anything.</p><p className="mt-7"><Link href="/collections" className="btn btn-gold facet">Shop the collection</Link></p></div>
        </div>
      </section>
    </div>
  );
}
