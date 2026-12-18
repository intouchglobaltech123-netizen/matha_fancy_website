"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSaved } from "@/lib/shop-state";
import { shop } from "@/models/shop.model";
import { notices } from "@/models/store.model";
import { HeartIcon, MenuIcon, PersonIcon } from "@/views/ui/icons";
import { openMenu } from "./MenuDrawer";
import { SearchButton } from "./Search";
import { ShopPanel } from "./ShopPanel";
import { TrayButton } from "./Tray";

const item = "group relative block py-2 font-medium transition-colors hover:text-gild aria-[current=page]:text-gild";
const icon = "relative size-11 place-items-center transition-colors hover:text-gild aria-[current=page]:text-gild";

/** Always on screen, on every page. Only at the very top of the home page does it let the hero show through. */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const saved = useSaved().length;
  const [shopOpen, setShopOpen] = useState(false);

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
    <header ref={ref} data-top="true" data-clear={pathname === "/"} className="site-header fixed inset-x-0 top-0 z-50" style={{ viewTransitionName: "site-header" }} onKeyDown={(e) => e.key === "Escape" && setShopOpen(false)}>
      <div className="notice"><ul aria-label="Shop news" className="flex justify-center gap-x-12 whitespace-nowrap text-sm font-semibold leading-8">{notices.map((text, i) => <li key={text} className={i ? "hidden lap:block" : ""}>{text}</li>)}</ul></div>
      <div className="gutter flex h-[4.75rem] items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={openMenu} aria-label="Open the menu" className="-ml-2.5 grid size-11 place-items-center transition-colors hover:text-gild lap:hidden"><MenuIcon /></button>
          <Link href="/" aria-label={`${shop.name}, home`} className="block w-28 shrink-0 sm:w-36 lap:w-44">
            <Image src="/brand/wordmark.webp" alt="" width={900} height={231} loading="eager" sizes="176px" />
          </Link>
        </div>
        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-4 xl:gap-7">
          <div className="hidden items-center lap:flex" onPointerEnter={(e) => e.pointerType === "mouse" && setShopOpen(true)} onPointerLeave={(e) => e.pointerType === "mouse" && setShopOpen(false)}>
            <Link href="/collections" onClick={() => setShopOpen(false)} aria-current={here("/collections")} className={item}>Shop</Link>
            <button type="button" aria-label="Show jewellery types" aria-expanded={shopOpen} aria-controls="shop-panel" onClick={() => setShopOpen((o) => !o)} className="grid h-[4.75rem] w-8 place-items-center"><svg viewBox="0 0 16 16" aria-hidden className={`size-3 transition-transform duration-300 ${shopOpen ? "rotate-180" : ""}`}><path d="m2 5 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
            {shopOpen && <ShopPanel onPick={() => setShopOpen(false)} />}
          </div>
          <Link href="/collections#bridal" className={`${item} hidden lap:block`}>Bridal</Link>
          <Link href="/visit" aria-current={here("/visit")} className={`${item} hidden lap:block`}>Visit</Link>
          <SearchButton />
          <div className="flex items-center sm:gap-1">
            <Link href="/saved" aria-label={`Wishlist, ${saved} ${saved === 1 ? "piece" : "pieces"}`} title="Wishlist" aria-current={here("/saved")} className={`${icon} hidden sm:grid`}><HeartIcon />{saved > 0 && <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gild px-1 text-[0.8125rem] font-semibold leading-none tabular-nums text-night">{saved}</span>}</Link>
            <Link href="/account" aria-label="My account" title="My account" aria-current={here("/account")} className={`${icon} grid`}><PersonIcon /></Link>
          </div>
          <TrayButton />
        </nav>
      </div>
    </header>
  );
}
