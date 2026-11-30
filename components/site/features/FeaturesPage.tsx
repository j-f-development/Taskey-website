import PageHero from "@/components/site/PageHero";
import PageClosing from "@/components/site/PageClosing";
import InEveryPlan from "@/components/site/InEveryPlan";
import Dotted from "@/components/site/Dotted";
import Pill, { DEMO_PATH, SIGNUP_URL } from "@/components/site/Pill";
import FeaturesTabs from "./FeaturesTabs";
import s from "./FeaturesPage.module.css";

/** Seite /features im neuen Stil (referenz/Features.dc.html). */
export default function FeaturesPage() {
  return (
    <div className="tks" style={{ background: "#fff" }}>
      <PageHero
        eyebrow="Funktionen"
        title="Taskey durchklicken"
        titleId="features-hero-title"
        text="Jedes Modul mit einem Blick in die echte Oberfläche. Wählen Sie eine Funktion, rechts läuft die Demo."
      >
        <Pill href={SIGNUP_URL} variant="white">
          Kostenlos starten
        </Pill>
        <Pill href={DEMO_PATH} variant="primary">
          Demo buchen
        </Pill>
      </PageHero>

      <div className="tks-page">
        <FeaturesTabs />
        <InEveryPlan />

        <section className="tks-section">
          <div className={`tks-card-dark ${s.statement}`}>
            <div className={s.statementCopy}>
              <span className={s.statementEyebrow}>Taskey in Zahlen</span>
              <h2 className={`tks-display ${s.statementTitle}`}>
                <Dotted tone="sky">Eine Spur, acht Module, kein Papier</Dotted>
              </h2>
              <p className={s.statementText}>
                Unter zwei Minuten pro Erfassung, acht Module in einer Plattform, eine Spur vom Einsatz bis in DATEV.
              </p>
            </div>
            <div className="tks-actions">
              <Pill href={SIGNUP_URL} variant="white">
                Kostenlos starten
              </Pill>
              <Pill href="/pricing" variant="glass">
                Abonnements ansehen
              </Pill>
            </div>
          </div>
        </section>
      </div>

      <PageClosing
        title="Taskey an Ihren Objekten zeigen."
        text="30 Minuten Demo mit echten Daten und echten Fragen. Danach entscheiden Sie."
      >
        <Pill href={DEMO_PATH} variant="white">
          Erstgespräch buchen
        </Pill>
        <Pill href="/pricing" variant="primary">
          Abonnements ansehen
        </Pill>
      </PageClosing>
    </div>
  );
}
