import type { Metadata } from "next";
import { Page } from "@/views/layout/Page";
import { OrdersView } from "@/views/orders/OrdersView";

export const metadata: Metadata = { title: "Your orders" };

export default function OrdersPage() {
  return <Page><OrdersView /></Page>;
}
