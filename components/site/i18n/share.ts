import type { Locale } from "@/lib/i18n-metadata";

/* Texte für den Taskey-Share-Grundriss (Startseite, Mega-Menü, Funktionen). */

const de = {
  title: "Grundriss mit Raumstatus, Beispieldaten",
  floor: "Bürogebäude · 1. OG",
  updated: "Stand 07:52 Uhr",
  status: {
    done: "Gereinigt",
    progress: "In Arbeit",
    issue: "Reklamation offen",
    open: "Noch nicht gereinigt",
  },
  rooms: {
    reception: "Empfang",
    office1: "Büro 1.01",
    office2: "Büro 1.02",
    meeting: "Besprechung",
    corridor: "Flur",
    kitchen: "Teeküche",
    wc: "WC",
    office3: "Büro 1.03",
    archive: "Archiv",
  },
  sample: "Beispieldaten",
};

export type ShareCopy = typeof de;

const en: ShareCopy = {
  title: "Floor plan with room status, sample data",
  floor: "Office building · 1st floor",
  updated: "As of 07:52",
  status: {
    done: "Cleaned",
    progress: "In progress",
    issue: "Open complaint",
    open: "Not cleaned yet",
  },
  rooms: {
    reception: "Reception",
    office1: "Office 1.01",
    office2: "Office 1.02",
    meeting: "Meeting room",
    corridor: "Corridor",
    kitchen: "Kitchenette",
    wc: "WC",
    office3: "Office 1.03",
    archive: "Archive",
  },
  sample: "Sample data",
};

const fr: ShareCopy = {
  title: "Plan d’étage avec statut des pièces, données d’exemple",
  floor: "Immeuble de bureaux · 1er étage",
  updated: "Mis à jour à 07h52",
  status: {
    done: "Nettoyé",
    progress: "En cours",
    issue: "Réclamation ouverte",
    open: "Pas encore nettoyé",
  },
  rooms: {
    reception: "Accueil",
    office1: "Bureau 1.01",
    office2: "Bureau 1.02",
    meeting: "Salle de réunion",
    corridor: "Couloir",
    kitchen: "Kitchenette",
    wc: "WC",
    office3: "Bureau 1.03",
    archive: "Archives",
  },
  sample: "Données d’exemple",
};

export const SHARE: Record<Locale, ShareCopy> = { de, en, fr };
