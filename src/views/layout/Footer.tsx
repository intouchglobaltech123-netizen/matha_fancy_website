import Image from "next/image";
import Link from "next/link";
import { generalEnquiry, mapsLink } from "@/controllers/enquiry.controller";
import { shop } from "@/models/shop.model";
import { OpenNow } from "@/views/ui/OpenNow";

const pages = [["Shop", "/collections"], ["Saved", "/saved"], ["Your orders", "/orders"], ["Help", "/help"], ["Visit", "/visit"]] as const;
const social = [["Instagram", shop.social.instagram], ["YouTube", shop.social.youtube], ["Facebook", shop.social.facebook]] as const;
const item = "inline-block py-1.5 transition-colors hover:text-gild";

/** A slim strip: who, where, and the few links a visitor still needs down here. */
export function Footer() {
  return (
    <footer className="relative z-10 bg-wine text-[0.9375rem]">
      {/* A hem of lotus petals, like the border of a silk saree. */}
      <svg aria-hidden className="block h-5 w-full bg-[linear-gradient(90deg,#b07d2b,#f0d08a_50%,#b07d2b)]"><defs><pattern id="hem" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="scale(0.5556)"><path d="M0 36V29C7 28 14 20 18 7c4 13 11 21 18 22v7Z" fill="#2a0612" /><path d="M18 17c2 5 4 8 7 11-3 1-5 1-7 4-2-3-4-3-7-4 3-3 5-6 7-11Z" fill="#c9973f" /><circle cx="0" cy="18" r="2" fill="#2a0612" /><circle cx="36" cy="18" r="2" fill="#2a0612" /></pattern></defs><rect width="100%" height="20" fill="url(#hem)" /></svg>

      <div className="gutter flex flex-col gap-x-12 gap-y-4 pb-5 pt-6 lap:flex-row lap:pr-32 lap:items-center lap:justify-between">
        <Image src="/brand/wordmark.webp" alt={shop.name} width={900} height={231} sizes="144px" className="w-32 lap:w-36" />
        <address className="not-italic text-mist">
          <OpenNow />
          <span className="block">{shop.address.line1}, {shop.address.line2}, {shop.address.region}</span>
          <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className={`${item} mr-6 text-porcelain`}>Get directions</a>
          <a href={generalEnquiry()} target="_blank" rel="noopener noreferrer" className={`${item} text-porcelain`}>WhatsApp {shop.phoneDisplay}</a>
        </address>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">{pages.map(([label, href]) => <li key={href}><Link href={href} className={item}>{label}</Link></li>)}</ul>
          <ul className="flex flex-wrap gap-x-6 text-mist">{social.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className={item}>{label}</a></li>)}</ul>
        </nav>
      </div>
      <p className="gutter pb-5 pr-24 text-sm text-mist lap:pr-32">Design preview: photos are computer-generated, and some prices and the delivery charge are samples.</p>
    </footer>
  );
}
