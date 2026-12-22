"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getRooms } from "@/controllers/catalogue.controller";
import { useSaved } from "@/lib/shop-state";
import { shop } from "@/models/shop.model";
import { notices } from "@/models/store.model";
import { HeartIcon, MenuIcon, PersonIcon, SearchIcon } from "@/views/ui/icons";
import { openMenu } from "./MenuDrawer";
import { TrayButton } from "./Tray";

const rooms = getRooms();
const cat = "relative flex h-11 items-center whitespace-nowrap text-[0.9375rem] font-medium transition-colors hover:text-gild";
const icon = "relative size-11 place-items-center transition-colors hover:text-gild aria-[current=page]:text-gild";

/** Always on screen, on every page. Only at the very top of the home page does it let the hero show through. */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const saved = useSaved().length;
  const router = useRouter();
  const [q, setQ] = useState("");
  const search = (e: React.FormEvent) => { e.preventDefault(); const term = q.trim(); router.push(term ? `/collections?q=${encodeURIComponent(term)}` : "/collections"); window.dispatchEvent(new CustomEvent("matha-search", { detail: term })); };

  useEffect(() => {
    const check = () => {
      const top = window.scrollY < 40;
      if (ref.current) { ref.current.dataset.top = String(top); ref.current.dataset.clear = String(top && pathname === "/"); }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [pathname]);

  const here = (href: string) => (pathname === href ? "page" : undefined);
  return (
    <header ref={ref} data-top="true" data-clear={pathname === "/"} className="site-header fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: "site-header" }}>
      <div className="notice"><div aria-label="Shop news" role="region" className="overflow-hidden"><ul className="flex w-max animate-[marquee_38s_linear_infinite] whitespace-nowrap text-sm font-semibold leading-8 hover:[animation-play-state:paused] motion-reduce:animate-none">{[0, 1].map((copy) => notices.map((text) => <li key={`${copy}-${text}`} aria-hidden={copy === 1 || undefined} className="flex items-center gap-x-8 pr-8"><span aria-hidden>✦</span>{text}</li>))}</ul></div></div>
      <div className="gutter flex h-[4.75rem] items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={openMenu} aria-label="Open the menu" className="-ml-2.5 grid size-11 place-items-center transition-colors hover:text-gild lap:hidden"><MenuIcon /></button>
          <Link href="/" aria-label={`${shop.name}, home`} className="block w-28 shrink-0 sm:w-36 lap:w-44">
            <Image src="/brand/wordmark.webp" alt="" width={900} height={231} loading="eager" sizes="176px" />
          </Link>
        </div>
        <form role="search" onSubmit={search} className="hidden max-w-xl flex-1 items-center rounded-full border border-gold/50 bg-porcelain/10 pl-5 pr-1 focus-within:border-gild lap:flex">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search jewellery" placeholder="Search haram, jhumka, bangles..." enterKeyHint="search" autoComplete="off" className="min-w-0 flex-1 bg-transparent py-2.5 text-[0.9375rem] text-porcelain outline-none placeholder:text-porcelain/60 [&::-webkit-search-cancel-button]:hidden" />
          <button type="submit" aria-label="Search" className="grid size-10 place-items-center rounded-full bg-gild text-night [&_svg]:size-5"><SearchIcon /></button>
        </form>
        <nav aria-label="Account" className="flex items-center gap-1 sm:gap-2">
          <Link href="/collections" aria-label="Search" className={`${icon} grid lap:hidden`}><SearchIcon /></Link>
          <Link href="/saved" aria-label={`Wishlist, ${saved} ${saved === 1 ? "piece" : "pieces"}`} title="Wishlist" aria-current={here("/saved")} className={`${icon} grid`}><HeartIcon />{saved > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gild px-1 text-[0.8125rem] font-semibold leading-none tabular-nums text-night">{saved}</span>}</Link>
          <Link href="/account" aria-label="My account" title="My account" aria-current={here("/account")} className={`${icon} grid`}><PersonIcon /></Link>
          <span className="ml-1"><TrayButton /></span>
        </nav>
      </div>
      <nav aria-label="Shop by type" className="hidden border-t border-gold/25 lap:block">
        <ul className="gutter flex items-center justify-center gap-x-8 xl:gap-x-11">
          <li><Link href="/collections" aria-current={here("/collections")} className={`${cat} aria-[current=page]:text-gild`}>Shop all</Link></li>
          {rooms.map((r) => <li key={r.id}><Link href={`/collections#${r.id}`} className={cat}>{r.name}</Link></li>)}
          <li><Link href="/collections#low" className={cat}>Under ₹500</Link></li>
          <li><Link href="/visit" aria-current={here("/visit")} className={`${cat} aria-[current=page]:text-gild`}>Visit shop</Link></li>
        </ul>
      </nav>
    </header>
  );
}
