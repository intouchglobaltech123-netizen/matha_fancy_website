import { getRooms, getShelves, getUnder499 } from "@/controllers/catalogue.controller";
import { About } from "@/views/home/About";
import { BridalSet } from "@/views/home/BridalSet";
import { Families } from "@/views/home/Families";
import { Favourites } from "@/views/home/Favourites";
import { Hero } from "@/views/home/Hero";
import { Offer499 } from "@/views/home/Offer499";
import { Promises } from "@/views/home/Promises";
import { Showcase } from "@/views/home/Showcase";
import { Reels } from "@/views/home/Reels";
import { Page } from "@/views/layout/Page";
import { RecentlyViewed } from "@/views/product/RecentlyViewed";

/** One scroll scene (Hero), then straight into the shop. */
export default function HomePage() {
  return (
    <Page>
      <Hero />
      <Families rooms={getRooms()} />
      <Showcase />
      <Favourites shelves={getShelves()} />
      <Offer499 pieces={getUnder499()} />
      <RecentlyViewed />
      <BridalSet />
      <Reels />
      <About />
      <Promises />
    </Page>
  );
}
