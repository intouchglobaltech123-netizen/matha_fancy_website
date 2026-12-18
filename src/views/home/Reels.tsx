import { shop } from "@/models/shop.model";
import { SocialIcon } from "@/views/ui/SocialIcon";

/** A gold ticket to the shop's own videos. */
export function Reels() {
  return (
    <section aria-labelledby="reels" className="gutter relative z-10 bg-porcelain pb-16 text-ink lap:pb-20">
      <div className="facet mx-auto flex max-w-[72rem] flex-col items-center gap-x-10 gap-y-6 bg-[linear-gradient(100deg,#d2a24c,#f0d08a_45%,#d9ab58)] px-6 py-8 text-center text-wine [--cut:1.4rem] lap:flex-row lap:px-12 lap:text-left">
        <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full bg-wine text-gild"><svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor"><path d="M6 3.500v17l14-8.500Z" /></svg></span>
        <div className="flex-1"><h2 id="reels" className="text-chapter">Watch our reels</h2><p className="mt-1">See new pieces move and catch the light.</p></div>
        <p className="flex flex-wrap justify-center gap-3">
          <a href={shop.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-wine facet"><SocialIcon name="instagram" />Instagram</a>
          <a href={shop.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-wine facet"><SocialIcon name="youtube" />YouTube</a>
        </p>
      </div>
    </section>
  );
}
