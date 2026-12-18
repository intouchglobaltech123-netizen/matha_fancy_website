import Link from "next/link";
import type { PieceView } from "@/controllers/catalogue.controller";
import { PieceCardView } from "@/views/collection/PieceCardView";
import { shelf, shelfSizes } from "@/views/collection/shelf";
import { Turntable } from "@/views/product/Turntable";
import { PiecePhoto } from "@/views/ui/PiecePhoto";
import { Badge, PriceTag } from "@/views/ui/PriceTag";
import { Loupe } from "./Loupe";
import { ProductActions } from "./ProductActions";
import { RecentlyViewed } from "./RecentlyViewed";

export function ProductView({ piece }: { piece: PieceView }) {
  const { slug, name, tamil, price, sizes, turns, story, details, finish, family, related } = piece;
  return (
    <div className="bg-porcelain text-ink">
      <div className="gutter pb-24 pt-32 lap:pb-32 lap:pt-32"><div className="grid items-start gap-10 lap:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lap:gap-[6vw]">
        <div data-product-photo={slug} className="relative lap:sticky lap:top-24 lap:mx-auto lap:w-full lap:max-w-[calc((100svh-8rem)*0.8)]">
          <Loupe src={piece.image}><PiecePhoto piece={piece} eager sizes="(min-width: 900px) 46vw, 92vw" /></Loupe>
          <Badge piece={piece} />
        </div>
        <div className="lap:flex lap:min-h-[calc(100svh-10rem)] lap:flex-col lap:justify-center">
          <Link href={`/collections#${family.id}`} className="thread self-start">{family.name}</Link>
          <p lang="ta" className="mt-8 font-tamil text-2xl text-[#4f0f24]">{tamil}</p>
          <h1 className="mt-2 text-title">{name}</h1>
          <p className="mt-6 max-w-[40ch] text-lede">{story}</p>
          <p className="mt-6 text-3xl font-light"><PriceTag piece={piece} /></p>
          <ProductActions slug={slug} name={name} price={price} sizes={sizes} soldOut={piece.soldOut} />
          <dl className="mt-10 max-w-[34rem]">
            <div className="grid grid-cols-[7rem_1fr] gap-4 border-t border-ink/20 py-4"><dt className="field-label">Finish</dt><dd>{finish}</dd></div>
            <div className="grid grid-cols-[7rem_1fr] gap-4 border-y border-ink/20 py-4"><dt className="field-label">Details</dt><dd><ul>{details.map((d) => <li key={d}>{d}</li>)}</ul></dd></div>
          </dl>
        </div>
      </div></div>
      {turns && <Turntable />}
      <section aria-labelledby="more" className="gutter pb-20 pt-20 lap:pb-28 lap:pt-28">
        <h2 id="more" className="text-title">More to look at</h2>
        <ul className={`mt-12 ${shelf}`}>
          {related.map((r) => <li key={r.slug} className="last:hidden lap:last:block"><PieceCardView piece={r} sizes={shelfSizes} /></li>)}
        </ul>
      </section>
      <RecentlyViewed now={slug} />
    </div>
  );
}
