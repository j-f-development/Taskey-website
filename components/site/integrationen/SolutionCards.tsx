import Link from "@/components/LocaleLink";
import Dotted from "@/components/site/Dotted";
import s from "./integrationen.module.css";

/*
 * Die früheren Ziele unter /loesungen sind entfernt (next.config leitet auf / um).
 * Daher zeigen die Karten auf die nächstpassenden bestehenden Seiten.
 */
type Solution = { eyebrow: string; title: string; text: string; href: string; dark?: boolean };

const SOLUTIONS: Solution[] = [
  {
    eyebrow: "Integration",
    title: "DATEV-Anbindung",
    text: "Standardisierter Lohn- und Buchungsexport.",
    href: "/integrationen/datev",
    dark: true,
  },
  {
    eyebrow: "Prozess",
    title: "Lohnvorbereitung",
    text: "Vom Einsatz bis zur Lohnabrechnung in einer Spur.",
    href: "/features",
  },
  {
    eyebrow: "Enterprise",
    title: "Mehrere Niederlassungen",
    text: "Mandantenstruktur, Rollen und Reports pro Standort.",
    href: "/pricing",
  },
  {
    eyebrow: "Übersicht",
    title: "Alle Lösungen",
    text: "Branchen-Lösungen von Unterhaltsreinigung bis FM.",
    href: "/",
  },
];

export default function SolutionCards() {
  return (
    <div className={s.cards}>
      {SOLUTIONS.map((it) => (
        <Link key={it.href} href={it.href} className={`${s.card}${it.dark ? ` ${s.cardDark}` : ""}`}>
          <span className={s.cardEyebrow}>{it.eyebrow}</span>
          <h3 className={s.cardTitle}>
            <Dotted tone={it.dark ? "sky" : "blue"}>{it.title}</Dotted>
          </h3>
          <p className={s.cardText}>{it.text}</p>
          <span className={s.cardMore}>
            Mehr <span aria-hidden>→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
