import type { Metadata } from "next";
import { Page } from "@/views/layout/Page";
import { CheckoutView } from "@/views/checkout/CheckoutView";

export const metadata: Metadata = { title: "Check out" };

export default function CheckoutPage() {
  return <Page><CheckoutView /></Page>;
}
