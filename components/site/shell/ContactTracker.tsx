"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * Zählt Klicks auf Telefon- und E-Mail-Links auf allen Seiten (auch SEO-Vorlagen).
 * Position = nächster Abschnitt mit data-track-position, sonst header/footer/main.
 */
export default function ContactTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]') as HTMLAnchorElement | null;
      if (!a) return;
      const tagged = a.closest<HTMLElement>("[data-track-position]")?.dataset.trackPosition;
      const area = a.closest("header") ? "header" : a.closest("footer") ? "footer" : "main";
      track(a.href.startsWith("tel:") ? "contact_phone_click" : "contact_email_click", { position: tagged ?? area });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
