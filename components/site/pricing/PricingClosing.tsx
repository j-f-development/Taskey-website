"use client";

import PageClosing from "@/components/site/PageClosing";
import Pill, { SIGNUP_URL, DEMO_PATH } from "@/components/site/Pill";

/** Abschluss der Abonnements-Seite (letztes Element, Footer schließt an). */
export default function PricingClosing() {
  return (
    <PageClosing
      title="30 Tage testen. Monatlich kündbar."
      text="Kein Setup-Aufwand, kein versteckter Mindestumsatz. Im Erstgespräch zeigen wir Taskey an Ihren echten Objekten."
    >
      <Pill href={SIGNUP_URL} variant="white">
        Kostenlos starten
      </Pill>
      <Pill href={DEMO_PATH} variant="primary">
        Erstgespräch buchen
      </Pill>
    </PageClosing>
  );
}
