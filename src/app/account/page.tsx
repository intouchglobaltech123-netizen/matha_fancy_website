import type { Metadata } from "next";
import { AccountView } from "@/views/account/AccountView";
import { Page } from "@/views/layout/Page";

export const metadata: Metadata = { title: "My account" };

export default function AccountPage() {
  return <Page><AccountView /></Page>;
}
