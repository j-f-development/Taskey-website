import type { ReactNode } from "react";

/*
 * Nur Optik (Relaunch 2026): Die Rechner nutzen Tailwind-Blau (#2563eb).
 * Innerhalb dieses Bereichs wird die Blau-Skala auf die Taskey-Farben gelegt,
 * der Inhalt der Seiten bleibt unverändert.
 */
export default function RechnerLayout({ children }: { children: ReactNode }) {
  return <div className="tks-rechner">{children}</div>;
}
