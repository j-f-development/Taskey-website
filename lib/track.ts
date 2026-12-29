/* ==================================================================
   Klick- und Formular-Events
   ------------------------------------------------------------------
   Sendet nur, wenn im Cookie-Banner „Statistik“ erlaubt wurde
   (siehe lib/consent.ts) und das Analytics-Skript geladen ist
   (components/AnalyticsScript.tsx).
   Ziele: Umami, Google Analytics und Microsoft Clarity.
   Eigener Tracker siehe relaunch/AUFGABE-tracking.md.
   ================================================================== */

import { hasAnalyticsConsent } from "@/lib/consent";

export type TrackEvent =
  | "cta_erstgespraech_click"
  | "cta_signup_click"
  | "form_erstgespraech_submit"
  | "contact_phone_click"
  | "contact_email_click";

export type TrackData = {
  /** Stelle auf der Seite, z. B. "header", "hero", "closing", "mobile_bar" */
  position: string;
  /** Pfad der Seite; wird automatisch gesetzt, wenn leer */
  page?: string;
  [key: string]: string | number | undefined;
};

type AnalyticsWindow = {
  umami?: { track: (event: string, data?: Record<string, unknown>) => void };
  gtag?: (command: "event", event: string, data?: Record<string, unknown>) => void;
  clarity?: (command: "event", event: string) => void;
};

export function track(event: TrackEvent, data: TrackData): void {
  if (!hasAnalyticsConsent()) return;
  const payload = { ...data, page: data.page ?? window.location.pathname };
  try {
    const w = window as unknown as AnalyticsWindow;
    w.umami?.track(event, payload);
    w.gtag?.("event", event, payload);
    w.clarity?.("event", event);
  } catch {
    // Tracking darf nie die Bedienung stören.
  }
}
