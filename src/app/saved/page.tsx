import type { Metadata } from "next";
import { Page } from "@/views/layout/Page";
import { SavedView } from "@/views/saved/SavedView";

export const metadata: Metadata = { title: "Saved pieces" };

export default function SavedPage() {
  return <Page><SavedView /></Page>;
}
