import type { Metadata } from "next";
import { HelpView } from "@/views/help/HelpView";
import { Page } from "@/views/layout/Page";

export const metadata: Metadata = { title: "Help", description: "Ordering, delivery, returns and care for 1 gram gold jewellery from Matha Fancy, Erode." };

export default function HelpPage() {
  return <Page><HelpView /></Page>;
}
