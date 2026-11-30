import Pill, { DEMO_PATH, SIGNUP_URL } from "@/components/site/Pill";
import s from "./home.module.css";

const ICON = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "#FFFFFF", strokeWidth: 2, strokeLinecap: "round" } as const;

export default function HomeHero() {
  return (
    <div className="tks-page">
      <section className={`tks-hero tks-dots ${s.hero}`} aria-labelledby="tks-home-title">
        <div className={s.heroInner}>
          <span className="tks-eyebrow">Software für Gebäudereinigung</span>
          <h1 id="tks-home-title" className={`tks-display ${s.heroTitle}`}>
            Reinigung.
            <br />
            In einer Spur.
          </h1>
          <p className={s.heroText}>
            Von der NFC-Zeiterfassung bis zum DATEV-Export, alles in einer Plattform. Für Gebäudereiniger, die messbar
            effizienter arbeiten wollen.
          </p>
          <div className="tks-actions">
            <Pill href={SIGNUP_URL} variant="white">
              Kostenlos starten
            </Pill>
            <Pill href={DEMO_PATH} variant="primary">
              Demo buchen
            </Pill>
            <Pill href="#funktionen" variant="text">
              Funktionen entdecken →
            </Pill>
          </div>
        </div>
        <ul className={s.heroBar}>
          <li>
            <svg {...ICON} aria-hidden="true">
              <path d="M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0" />
              <circle cx="12" cy="12" r="1" />
            </svg>
            NFC-Check-in direkt im Objekt
          </li>
          <li>
            <svg {...ICON} aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
            Personal- und Einsatzplanung per Drag-and-Drop
          </li>
          <li>
            <svg {...ICON} aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h10" />
            </svg>
            DATEV und LexOffice angebunden
          </li>
        </ul>
      </section>
    </div>
  );
}
