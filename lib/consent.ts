/* ==================================================================
   Cookie-Einwilligung lesen
   ------------------------------------------------------------------
   Kommt ein neues Analyse-Werkzeug dazu, CONSENT_VERSION erhöhen:
   Eine ältere Einwilligung galt nur für die damals genannten Dienste.
   Der Banner fragt dann alle Besucher einmal neu.
   Version 2: Google Analytics und Microsoft Clarity.
   ================================================================== */

export const CONSENT_KEY = "taskey-cookie-consent";
export const CONSENT_EVENT = "taskey-cookie-consent-changed";
export const CONSENT_VERSION = 2;

export type CookiePreferences = {
  necessary: boolean;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  external: boolean;
};

/** Gültige Auswahl oder null, wenn noch keine (oder nur eine veraltete) vorliegt. */
export function readConsent(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = JSON.parse(window.localStorage.getItem(CONSENT_KEY) ?? "null");
    return raw?.version === CONSENT_VERSION ? (raw as CookiePreferences) : null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return Boolean(readConsent()?.analytics);
}
