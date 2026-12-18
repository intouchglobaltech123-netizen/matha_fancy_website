import { getRooms, getShelves } from "@/controllers/catalogue.controller";
import { Doors } from "@/views/home/Doors";
import { Families } from "@/views/home/Families";
import { Favourites } from "@/views/home/Favourites";
import { Hero } from "@/views/home/Hero";
import { Promises } from "@/views/home/Promises";
import { Page } from "@/views/layout/Page";
import { RecentlyViewed } from "@/views/product/RecentlyViewed";

/** One scroll scene (Hero), then straight into the shop. */
export default function HomePage() {
  return (
    <Page>
      <Hero />
      <Families rooms={getRooms()} />
      <Favourites shelves={getShelves()} />
      <RecentlyViewed />
      <Doors />
      <Promises />
    </Page>
  );
}
