import type { Metadata } from "next";
import { Page } from "@/views/layout/Page";
import { SavedView } from "@/views/saved/SavedView";

export const metadata: Metadata = { title: "Wishlist" };

export default function SavedPage() {
  return <Page><SavedView /></Page>;
}
