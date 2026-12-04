import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Rechtstext from "@/components/Rechtstext";
import {
  isLegalKind,
  ladeRechtstext,
  LEGAL_LABELS,
  type LegalKind,
} from "@/lib/rechtstexte";

export const revalidate = 300;

// Fallback für den Fall, dass die Schnittstelle nicht erreichbar ist.
// Nur diese drei Arten haben historische statische Dokumente in public/legal/.
const STATIC_FALLBACK: Partial<Record<LegalKind, string>> = {
  agb: "/legal/agb-b2b.html",
  sla: "/legal/sla.html",
  avv: "/legal/avv.html",
  nutzung_share: "/legal/agb-share.html",
  nutzung_mitarbeiter: "/legal/agb-mitarbeiter.html",
};

type Props = {
  params: Promise<{ locale: "de" | "en" | "fr"; art: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { art } = await params;
  if (!isLegalKind(art)) return { title: "Rechtliches" };
  const doc = await ladeRechtstext(art);
  const title = doc?.title ?? LEGAL_LABELS[art];
  return {
    title: `${title} – Taskey`,
    description: `${title} – aktuell gültige Fassung.`,
  };
}

export default async function Page({ params }: Props) {
  const { locale, art } = await params;
  if (!isLegalKind(art)) notFound();

  const doc = await ladeRechtstext(art);
  if (!doc) {
    const fb = STATIC_FALLBACK[art];
    if (fb) redirect(fb);
    notFound();
  }

  return <Rechtstext doc={doc} kind={art} locale={locale} />;
}
