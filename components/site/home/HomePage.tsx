import FeatureWindow from "@/components/home/feature-window/FeatureWindow";
import Dotted from "@/components/site/Dotted";
import Faq, { type FaqEntry } from "@/components/site/Faq";
import PageClosing from "@/components/site/PageClosing";
import Pill, { DEMO_PATH, SIGNUP_URL } from "@/components/site/Pill";
import HomeHero from "./HomeHero";
import HomeProblem from "./HomeProblem";
import HomeWords from "./HomeWords";
import s from "./home.module.css";

/** Kundenstimmen erst einblenden, wenn echte Zitate vorliegen. Keine Zitate erfinden. */
export const SHOW_TESTIMONIALS = false;

/** FAQ der Startseite. Antworten aus vorhandenen Texten der Website; „[ANTWORT]“ = noch offen. */
export const HOME_FAQ: FaqEntry[] = [
  {
    q: "Wie schnell bin ich mit Taskey startklar?",
    // Quelle: Vergleichsseite fortytools, FAQ „Wie schnell kann ich starten?“
    a: "Registrierung sofort, Live-Betrieb mit dem Done-for-you Setup in 48 Stunden.",
  },
  {
    q: "Brauche ich eigene NFC-Tags?",
    a: "[ANTWORT]",
  },
  {
    q: "Funktioniert Taskey mit DATEV und LexOffice?",
    // Quelle: bisherige Startseite, Prinzip „Integration“
    a: "Ja. DATEV, LexOffice und Ihr Lohnbüro sind eingebaut. Zeiten, Belege und Zahlen laufen ohne Umweg weiter.",
  },
  {
    q: "Wo liegen meine Daten?",
    // Quelle: Ratgeber/Branchenseiten, FAQ „Wo werden Daten gespeichert?“
    a: "Ausschließlich auf Servern in Deutschland. Übertragung verschlüsselt. Konform mit DSGVO.",
  },
  {
    q: "Was kostet Taskey und wie kündige ich?",
    // Quelle: Beschreibung der Abo-Seite
    a: "Beginner ab 69 €, Pro ab 179 €, Business ab 249 € pro Monat. Unbegrenzt viele Mitarbeitende. Jahresvertrag oder monatlich kündbar.",
  },
];

function HomeFeatures() {
  return (
    <div className="tks-page">
      <section className={s.features} aria-labelledby="tks-features-title">
        <div className={s.featuresHead}>
          <div>
            <h2 id="tks-features-title" className={`tks-display ${s.featuresTitle}`}>
              <Dotted>Ein Dashboard für Ihren ganzen Betrieb</Dotted>
            </h2>
            <p className="tks-lede">
              Klicken Sie sich durch die vier zentralen Funktionen von Taskey, genau so, wie Sie sie später selbst nutzen.
            </p>
          </div>
          <Pill href="/features" variant="primary" size="sm">
            Alle Funktionen ansehen
          </Pill>
        </div>
        <div id="funktionen" className={`tks-dots-navy ${s.frame}`}>
          <FeatureWindow framed />
        </div>
      </section>
    </div>
  );
}

function HomeTestimonials() {
  if (!SHOW_TESTIMONIALS) return null;
  return (
    <div className="tks-page">
      <section className="tks-section">
        <h2 className="tks-display tks-h2-lg" style={{ marginBottom: 40 }}>
          <Dotted>Was Kunden sagen</Dotted>
        </h2>
        <div className={s.quotes}>
          <figure className={s.quoteMain} style={{ margin: 0 }}>
            <svg width="36" height="28" viewBox="0 0 36 28" fill="#7FB2F0" aria-hidden="true">
              <path d="M0 28V16C0 7 5 1 14 0v6c-4 1-6 4-6 8h6v14H0zm20 0V16c0-9 5-15 14-16v6c-4 1-6 4-6 8h6v14H20z" />
            </svg>
            <blockquote style={{ margin: 0, fontSize: "clamp(22px, 2.4vw, 30px)", lineHeight: 1.35, fontWeight: 500 }}>
              [ECHTES KUNDENZITAT]
            </blockquote>
            <figcaption style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--tks-blue)" }} />
              <span>
                <b style={{ display: "block", fontWeight: 600 }}>[NAME]</b>
                <span style={{ fontSize: 14, color: "#B8C4D6" }}>[ROLLE, FIRMA]</span>
              </span>
            </figcaption>
          </figure>
          <div className={s.quoteSide}>
            {["[KUNDENZITAT 2]", "[KUNDENZITAT 3]"].map((q) => (
              <figure key={q} className={s.quoteSmall} style={{ margin: 0 }}>
                <blockquote style={{ margin: 0, fontSize: 18, lineHeight: 1.5 }}>{q}</blockquote>
                <figcaption style={{ fontSize: 14 }}>
                  <b>[NAME]</b> · <span style={{ color: "var(--tks-muted)" }}>[FIRMA]</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="tks">
      <HomeHero />
      <HomeProblem />
      <HomeFeatures />
      <HomeWords />
      <HomeTestimonials />
      <div className="tks-page">
        <section className={s.faq} aria-labelledby="tks-faq-title">
          <h2 id="tks-faq-title" className={`tks-display ${s.faqTitle}`}>
            FAQ
          </h2>
          <Faq items={HOME_FAQ} />
        </section>
      </div>
      <PageClosing
        title="Bereit für eine Spur?"
        text="Kostenlos starten oder im Erstgespräch Ihre Objekte direkt im Dashboard sehen."
      >
        <Pill href={SIGNUP_URL} variant="white">
          Kostenlos starten
        </Pill>
        <Pill href={DEMO_PATH} variant="primary">
          Erstgespräch buchen
        </Pill>
      </PageClosing>
    </div>
  );
}
