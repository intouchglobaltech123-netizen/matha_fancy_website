import Link from "next/link";

const sells = ["Guarantee jewellery", "Imitation jewellery", "Bridal jewellery", "Fancy items", "Gifts", "Cosmetics"];

/** Who we are, in the shop's own words from its Instagram. */
export function About() {
  return (
    <section aria-labelledby="about-us" className="gutter relative z-10 bg-porcelain pb-16 text-ink lap:pb-20">
      <div className="mx-auto grid max-w-[72rem] items-center gap-x-14 gap-y-6 border-y border-gold/60 py-10 lap:grid-cols-[auto_1fr] lap:py-12">
        <p className="text-center lap:text-left"><span className="block font-display text-[4.5rem] leading-none text-[#4f0f24] lap:text-[6rem]">40</span><span className="font-display text-xl">years of trust</span></p>
        <div>
          <h2 id="about-us" className="text-chapter">About us</h2>
          <p className="mt-3 max-w-[60ch]">Matha Fancy &amp; Gold Covering has been a trusted shop at P S Park, Erode, for 40 years. Families come to us for wedding sets, everyday pieces and gifts, all under one roof.</p>
          <ul className="mt-4 flex flex-wrap gap-2">{sells.map((s) => <li key={s} className="facet bg-ink/8 px-4 py-1.5 text-[0.9375rem] [--cut:0.4rem]">{s}</li>)}</ul>
          <p className="mt-5"><Link href="/visit" className="thread">Visit the shop</Link></p>
        </div>
      </div>
    </section>
  );
}
