import type { ModuleKey } from "@/components/features/FeaturesInteractive";

/** Die acht Tabs der Features-Seite. Texte nach referenz/Features.dc.html. */
export type FeatureTab = {
  key: ModuleKey;
  name: string;
  eyebrow: string;
  /** ohne Punkt am Ende */
  title: string;
  text: string;
  /** Pfad in der Fensterleiste: dashboard.taskeyapp.com/… */
  url: string;
};

export const FEATURE_TABS: FeatureTab[] = [
  {
    key: "zeiterfassung",
    name: "NFC-Zeiterfassung",
    eyebrow: "Zeiterfassung",
    title: "NFC-Check-in direkt am Objekt",
    text: "Mitarbeitende halten das Telefon an einen NFC-Tag am Objekt. Taskey schreibt Start, Ende und Pause minutengenau, mit Standort und Gerät protokolliert.",
    url: "zeiterfassung",
  },
  {
    key: "einsatzplanung",
    name: "Einsatzplanung",
    eyebrow: "Planung",
    title: "Gemeinsam gut geplant",
    text: "Die richtige Besetzung für jeden Standort und jede Schicht. Ausfälle sehen Sie sofort und planen per Drag-and-Drop um.",
    url: "personalplanung",
  },
  {
    key: "nachweise",
    name: "Nachweise",
    eyebrow: "Qualität",
    title: "Nachweise mit Foto, Zeit und Ort",
    text: "Jeder Raum, jede Leistung, dokumentiert mit Foto, Uhrzeit und Mitarbeiterkürzel. Als PDF für Audit und Kunde exportierbar, revisionsfest.",
    url: "nachweise",
  },
  {
    key: "live-margen",
    name: "Live-Margen",
    eyebrow: "Finanzen",
    title: "Marge pro Objekt, live",
    text: "Einnahmen, Ausgaben und Ergebnis auf einen Blick. Sie sehen, welches Objekt sich lohnt und wo Marge verloren geht.",
    url: "margen",
  },
  {
    key: "rechnungen",
    name: "Rechnungen",
    eyebrow: "Abrechnung",
    title: "Rechnungen entstehen automatisch",
    text: "Jeden Monat für jedes Objekt, aus den erfassten Einsätzen. Mit DATEV-Export für Ihren Steuerberater.",
    url: "rechnungen",
  },
  {
    key: "auftraggeber",
    name: "Auftraggeber",
    eyebrow: "Taskey Share",
    title: "Ihr Kunde sieht live, was passiert",
    text: "Ein eigener Zugang pro Objekt: Reinigungsstand, Nachweise und Beanstandungen. Gute Arbeit wird sichtbar.",
    url: "auftraggeber",
  },
  {
    key: "mobile",
    name: "Mobile App",
    eyebrow: "Für das Team",
    title: "In Minuten gelernt",
    text: "Reinigungskräfte sehen ihre Einsätze, checken per NFC ein und machen Foto-Nachweise. Objektleitung lernt Taskey in einer Schicht.",
    url: "app",
  },
  {
    key: "sicherheit",
    name: "Sicherheit",
    eyebrow: "Datenschutz",
    title: "Server in Deutschland",
    text: "Hosting ausschließlich in Deutschland, AV-Vertrag und dokumentierte Prozesse. Rollen und Rechte steuern, wer was sieht.",
    url: "sicherheit",
  },
];
