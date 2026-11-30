"use client";

import Link from "@/components/LocaleLink";
import { useLanguage } from "@/context/LanguageContext";
import { Logo } from "./SiteHeader";
import { DEMO_PATH } from "./Pill";

const LABELS = {
  de: { claim: "Die Plattform für Gebäudereinigung.", integrations: "Integrationen", demo: "Erstgespräch", partners: "Partnerschaften", customers: "Kunden", guides: "Ratgeber", appPrivacy: "App-Datenschutz" },
  en: { claim: "The platform for commercial cleaning.", integrations: "Integrations", demo: "Book a call", partners: "Partnerships", customers: "Customers", guides: "Guides", appPrivacy: "App privacy" },
  fr: { claim: "La plateforme du nettoyage professionnel.", integrations: "Intégrations", demo: "Premier entretien", partners: "Partenariats", customers: "Clients", guides: "Guides", appPrivacy: "Confidentialité de l’app" },
} as const;

/**
 * Footer im neuen Stil: blaue Fläche mit Punktraster, weiße Footer-Karte und großer blasser Schriftzug.
 * Steht am Ende jeder Seite. Hat eine Seite einen Abschluss (<PageClosing />), schließt der Footer
 * nahtlos daran an (siehe .tks-closing / body:has(.tks-closing) in site.css).
 */
export default function SiteFooter() {
  const { t, language } = useLanguage();
  const L = LABELS[language] ?? LABELS.de;

  return (
    <div className="tks tks-foot-wrap">
      <footer className="tks-foot tks-dots">
        <div className="tks-foot-card">
          <div className="tks-foot-col" style={{ flex: "1 1 240px", gap: 14, color: "var(--tks-muted)" }}>
            <Link href="/" className="tks-logo" aria-label="Taskey">
              <Logo size={22} />
            </Link>
            <span>{L.claim}</span>
            <span style={{ lineHeight: 1.6 }}>
              Schulz &amp; Stosse GbR
              <br />
              In der Acht 44, 66333 Völklingen
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <a href="mailto:info@taskeyapp.com">info@taskeyapp.com</a>
              <a href="tel:+4915168488999">+49 151 68488999</a>
            </span>
          </div>

          <div className="tks-foot-col">
            <b>{t("footer.col.product")}</b>
            <Link href="/features">{t("footer.link.features")}</Link>
            <Link href="/pricing">{t("footer.link.pricing")}</Link>
            <Link href="/integrationen">{L.integrations}</Link>
            <a href="https://share.taskeyapp.com" target="_blank" rel="noopener noreferrer">
              {t("footer.link.taskeyShare")}
            </a>
          </div>

          <div className="tks-foot-col">
            <b>{t("footer.col.company")}</b>
            <Link href="/about">{t("footer.link.about")}</Link>
            <Link href={DEMO_PATH}>{L.demo}</Link>
            <Link href="/support">{t("footer.link.contact")}</Link>
            <Link href="/news">{t("footer.link.news")}</Link>
            <Link href="/kunden">{L.customers}</Link>
            <Link href="/ratgeber">{L.guides}</Link>
            <Link href="/partnerschaften">{L.partners}</Link>
          </div>

          <div className="tks-foot-col">
            <b>{t("footer.col.legal")}</b>
            <Link href="/impressum">{t("footer.link.imprint")}</Link>
            <Link href="/datenschutz">{t("footer.link.privacy")}</Link>
            <Link href="/agb">{t("footer.link.agb")}</Link>
            <Link href="/datenschutz-app">{L.appPrivacy}</Link>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem("taskey-cookie-consent");
                window.location.reload();
              }}
            >
              {t("footer.cookie")}
            </button>
          </div>

          <div className="tks-foot-bottom">
            <span>
              © {new Date().getFullYear()} Taskey. {t("footer.rights")}
            </span>
            <span>{t("footer.madeIn")}</span>
          </div>
        </div>

        <div aria-hidden className="tks-foot-word">
          taskey.
        </div>
      </footer>
    </div>
  );
}
