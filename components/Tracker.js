"use client";
import { useEffect } from "react";
import { ADS } from "../lib/config";
import { conv } from "../lib/track";

export default function Tracker() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      const h = a.getAttribute("href") || "";
      if (h.startsWith("tel:")) conv(ADS.call);
      else if (h.includes("wa.me")) conv(ADS.whatsapp);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
