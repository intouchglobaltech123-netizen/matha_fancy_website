"use client";

import { useState } from "react";
import { announce } from "@/views/layout/Announcer";
import { ShareIcon } from "@/views/ui/icons";

/** The phone's own share sheet where there is one, otherwise the link is copied. */
export function ShareButton({ name }: { name: string }) {
  const [said, setSaid] = useState("");
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) { await navigator.share({ title: name, url }); return; }
      await navigator.clipboard.writeText(url);
      setSaid("Link copied"); announce("Link copied");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return; // they changed their mind
      setSaid("Copy the link from the address bar");
    }
    window.setTimeout(() => setSaid(""), 2500);
  };
  return <button type="button" onClick={share} className="inline-flex min-h-11 items-center gap-2"><ShareIcon />{said || "Share"}</button>;
}
