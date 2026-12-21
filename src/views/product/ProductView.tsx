import Link from "next/link";
import type { PieceView } from "@/controllers/catalogue.controller";
import { formatPrice } from "@/lib/format";
import { help } from "@/models/help.model";
import { shop } from "@/models/shop.model";
import { store } from "@/models/store.model";
import { PieceCardView } from "@/views/collection/PieceCardView";
import { shelf, shelfSizes } from "@/views/collection/shelf";
import { Turntable } from "@/views/product/Turntable";
import { CashIcon, ChatIcon, ShopIcon, VanIcon } from "@/views/ui/icons";
import { PriceTag } from "@/views/ui/PriceTag";
import { Gallery } from "./Gallery";
import { ProductActions } from "./ProductActions";
import { RecentlyViewed } from "./RecentlyViewed";

const box = "border-t border-ink/20 py-7";
const promises = [
  { Icon: VanIcon, name: `Delivery ${formatPrice(store.delivery.fee)}`, line: `Free above ${formatPrice(store.delivery.freeAbove)}` },
  { Icon: CashIcon, name: "Cash on delivery", line: "Or pay by UPI" },
  { Icon: ChatIcon, name: "Pay after we confirm", line: "We check stock first" },
  { Icon: ShopIcon, name: "Collect it in Erode", line: shop.hours.days },
];
const questions = help.filter((topic) => topic.id === "care" || topic.id === "returns").flatMap((topic): { ask: string; say: string }[] => [...topic.answers]);

/** Everything needed to decide, on one full page: photographs stay in view on the left while the facts scroll on the right. */
export function ProductView({ piece }: { piece: PieceView }) {
  const { slug, name, tamil, price, sizes, turns, story, details, finish, family, related } = piece;
  const facts = [["Type", family.name], ["Finish", finish], ["Includes", details.join(", ")], ...(sizes ? [["Sizes", sizes.join(", ")]] : []), ["Sold by", `${shop.name}, Brough Road, Erode`]];
  return (
    <div className="bg-porcelain text-ink">
      <div className="gutter pb-16 pt-29 lap:pb-24 lap:pt-32">
        <nav aria-label="Where you are" className="mb-4 text-[0.9375rem] text-ink/75">
          <ol className="flex flex-wrap gap-x-2">
            {[["Home", "/"], ["Shop", "/collections"], [family.name, `/collections#${family.id}`]].map(([label, href]) => <li key={href} className="flex gap-2"><Link href={href} className="hover:underline">{label}</Link><span aria-hidden>›</span></li>)}
            <li aria-current="page" className="font-medium text-ink">{name}</li>
          </ol>
        </nav>
        <div className="grid items-start gap-8 lap:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lap:gap-[4vw]">
          <div className="lap:sticky lap:top-24 lap:w-full lap:max-w-[calc((100svh-9rem)*0.8+5.5rem)]"><Gallery piece={piece} /></div>
          <div>
            <p lang="ta" className="font-tamil text-xl text-[#4f0f24]">{tamil}</p>
            <h1 className="mt-1 text-[2.1rem] leading-tight lap:text-5xl">{name}</h1>
            <p className="mt-3 text-3xl font-semibold"><PriceTag piece={piece} /></p>
            <ProductActions slug={slug} name={name} price={price} sizes={sizes} soldOut={piece.soldOut} askPrice={piece.askPrice} />
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-ink/20 py-7">
              {promises.map(({ Icon, name: what, line }) => <li key={what} className="flex items-start gap-3 [&_svg]:size-7"><span className="text-kaavi"><Icon /></span><span className="leading-snug"><span className="block font-semibold">{what}</span><span className="text-[0.9375rem] text-ink/75">{line}</span></span></li>)}
            </ul>
            <section aria-labelledby="about" className={box}>
              <h2 id="about" className="text-2xl">About this piece</h2>
              <p className="mt-3 max-w-[60ch]">{story}</p>
              <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">{details.map((d) => <li key={d} className="flex gap-3"><span aria-hidden className="mt-[0.6em] size-2 shrink-0 rotate-45 bg-gold" />{d}</li>)}</ul>
            </section>
            <section aria-labelledby="facts" className={box}>
              <h2 id="facts" className="text-2xl">Product details</h2>
              <dl className="mt-4">{facts.map(([what, value]) => <div key={what} className="grid grid-cols-[6.5rem_1fr] gap-4 px-4 py-3 odd:bg-ink/6 sm:grid-cols-[10rem_1fr]"><dt className="text-ink/75">{what}</dt><dd className="font-medium">{value}</dd></div>)}</dl>
            </section>
            <section aria-labelledby="asked" className={box}>
              <h2 id="asked" className="text-2xl">Good to know</h2>
              <div className="mt-2">
                {questions.filter(({ ask }) => sizes || !ask.includes("size")).map(({ ask, say }) => (
                  <details key={ask} className="group border-b border-ink/12 last:border-0">
                    <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-6 py-3 font-semibold [&::-webkit-details-marker]:hidden">{ask}<svg viewBox="0 0 16 16" aria-hidden className="size-4 shrink-0 text-kaavi transition-transform duration-300 group-open:rotate-45"><path d="M8 2v12M2 8h12" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></summary>
                    <p className="max-w-[60ch] pb-5">{say}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
      {turns && <Turntable />}
      <section aria-labelledby="more" className="gutter pb-16 pt-16 lap:pb-24 lap:pt-20">
        <h2 id="more" className="text-chapter">You may also like</h2>
        <ul className={`mt-8 ${shelf}`}>
          {related.map((r) => <li key={r.slug} className="last:hidden sm:last:block lap:last:hidden min-[66rem]:last:block"><PieceCardView piece={r} sizes={shelfSizes} /></li>)}
        </ul>
      </section>
      <RecentlyViewed now={slug} />
    </div>
  );
}
