import Image from "next/image";
import Link from "next/link";
import { generalEnquiry, mapsLink } from "@/controllers/enquiry.controller";
import { shop } from "@/models/shop.model";
import { Hem } from "@/views/ui/Hem";
import { OpenNow } from "@/views/ui/OpenNow";
import { SocialIcon } from "@/views/ui/SocialIcon";

const pages = [["Shop", "/collections"], ["Wishlist", "/saved"], ["Account", "/account"], ["Help", "/help"], ["Visit", "/visit"]] as const;
const social = [["Instagram", "instagram"], ["YouTube", "youtube"], ["Facebook", "facebook"]] as const;

/** Small and centred: the shop's monogram hangs on the hem like a pendant, with the few links still needed below it. */
export function Footer() {
  return (
    <footer className="relative z-10 bg-wine text-center text-[0.9375rem]">
      <Hem />
      <Link href="/" aria-label={`${shop.name}, home`} className="absolute left-1/2 top-0 grid size-24 -translate-x-1/2 -translate-y-[42%] place-items-center rounded-full border-[3px] border-gold bg-porcelain shadow-[0_0_0_5px_var(--color-wine)]">
        <Image src="/brand/monogram.webp" alt="" width={512} height={486} sizes="72px" className="w-[4.4rem]" />
      </Link>
      <div className="gutter pb-5 pt-14 max-lap:pb-24">
        <nav aria-label="Footer"><ul className="flex flex-wrap justify-center gap-x-5 font-display text-[1.0625rem] sm:gap-x-7 sm:text-lg">{pages.map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-1.5 transition-colors hover:text-gild">{label}</Link></li>)}</ul></nav>
        <div className="mt-2 flex flex-col items-center justify-center gap-x-9 gap-y-3 lap:flex-row">
        <address className="flex flex-wrap items-center justify-center gap-x-7 gap-y-1 not-italic text-mist">
          <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-gild">{shop.address.line1}, {shop.address.line2}</a>
          <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-gild">WhatsApp {shop.phoneDisplay}</a>
          <OpenNow />
        </address>
        <ul className="flex gap-2.5">{social.map(([label, id]) => <li key={id}><a href={shop.social[id]} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-full border border-gold/60 text-gild transition-colors hover:bg-gild hover:text-wine"><SocialIcon name={id} /></a></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
