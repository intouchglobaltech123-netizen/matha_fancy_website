import Image from "next/image";
import Link from "next/link";
import { cutoutOf, findPiece } from "@/controllers/catalogue.controller";
import { archClip } from "@/lib/arch";
import { PriceTag } from "@/views/ui/PriceTag";

/** Where each ornament sits on a 1600 x 900 stage, and the thread that leads from it to its name. */
const parts = [
  { name: "Jhumkas", href: "/collections#earrings", side: "left", y: 417, thread: "M578 417H400" },
  { name: "Bangles", href: "/collections#bangles", side: "left", y: 623, thread: "M540 623H400" },
  { name: "Nethi chutti", side: "right", y: 262, thread: "M826 310L874 262H1200" },
  { name: "Choker", href: "/collections#choker", side: "right", y: 505, thread: "M872 428L949 505H1200" },
  { name: "Long haram", href: "/collections#haram", side: "right", y: 724, thread: "M858 724H1200" },
] as const;

const Name = ({ part }: { part: (typeof parts)[number] }) => ("href" in part ? <Link href={part.href} className="thread">{part.name}</Link> : <>{part.name}</>);

/** The bridal set hung in a temple niche, with every ornament named. */
export function BridalSet() {
  const piece = findPiece("kalyana-bridal-set");
  if (!piece) return null;
  return (
    <section aria-labelledby="bridal" className="gutter relative z-10 bg-porcelain pb-16 pt-8 text-center text-ink lap:pb-20">
      <h2 id="bridal" className="text-title">One set, the whole bride</h2>
      <div className="relative mx-auto mt-8 max-w-[72rem] lap:mt-10 lap:aspect-[16/9]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[24rem] bg-gold lap:absolute lap:left-[27.5%] lap:w-[45%] lap:max-w-none" style={{ clipPath: archClip }}>
          <div className="absolute inset-[5px] bg-[radial-gradient(ellipse_at_50%_42%,#6b1830,#3f0c1c_60%,#2a0612)]" style={{ clipPath: archClip }} />
          <Image src={cutoutOf(piece.slug)} alt={piece.name} width={1200} height={1500} sizes="(min-width: 900px) 32rem, 86vw" className="absolute left-[6%] top-[10%] w-[88%] drop-shadow-[0_18px_16px_rgb(0_0_0/0.45)]" />
        </div>
        <svg viewBox="0 0 1600 900" aria-hidden className="absolute inset-0 hidden size-full lap:block" fill="none" stroke="var(--color-gold)" strokeWidth="2.5">
          {parts.map((part) => <path key={part.name} d={part.thread} />)}
          {parts.map((part) => { const [x, y] = part.thread.slice(1).split(/[HL]/)[0].split(" "); return <circle key={part.name} cx={x} cy={y} r="7" fill="var(--color-gild)" stroke="#2a0612" />; })}
        </svg>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 font-display text-xl lap:mt-0 lap:block lap:text-3xl">
          {parts.map((part) => <li key={part.name} className={`lap:absolute lap:-translate-y-1/2 ${part.side === "left" ? "lap:right-[76.2%]" : "lap:left-[76.2%]"}`} style={{ top: `${part.y / 9}%` }}><Name part={part} /></li>)}
        </ul>
      </div>
      <p className="mt-8 text-lede">{piece.name} <span className="ml-3 text-xl font-semibold"><PriceTag piece={piece} /></span></p>
      <p className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-4"><Link href={`/jewellery/${piece.slug}`} className="btn btn-wine facet">View this set</Link><Link href="/collections#bridal" className="thread">All bridal pieces</Link></p>
    </section>
  );
}
