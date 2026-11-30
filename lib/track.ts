/* ==================================================================
   Klick- und Formular-Events
   ------------------------------------------------------------------
   Sendet nur, wenn im Cookie-Banner „Statistik“ erlaubt wurde
   (localStorage "taskey-cookie-consent" → analytics: true) und das
   Analytics-Skript geladen ist (components/AnalyticsScript.tsx).
   Ziel heute: Umami. Eigener Tracker siehe relaunch/AUFGABE-tracking.md.
   ================================================================== */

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

type Umami = { track: (event: string, data?: Record<string, unknown>) => void };

const CONSENT_KEY = "taskey-cookie-consent";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const prefs = JSON.parse(window.localStorage.getItem(CONSENT_KEY) ?? "null");
    return Boolean(prefs?.analytics);
  } catch {
    return false;
  }
}

export function track(event: TrackEvent, data: TrackData): void {
  if (!hasAnalyticsConsent()) return;
  const payload = { ...data, page: data.page ?? window.location.pathname };
  try {
    (window as unknown as { umami?: Umami }).umami?.track(event, payload);
  } catch {
    // Tracking darf nie die Bedienung stören.
  }
}
