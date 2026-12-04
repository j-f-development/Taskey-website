import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Rechtstext from "@/components/Rechtstext";
import {
  isLegalKind,
  ladeRechtstext,
  LEGAL_LABELS,
} from "@/lib/rechtstexte";

// Alte Fassungen: zwar öffentlich abrufbar (weil Kunden zugestimmt haben),
// aber nicht in Suchmaschinen aufnehmen. Robots-Flag kommt aus generateMetadata.

type Props = {
  params: Promise<{
    locale: "de" | "en" | "fr";
    art: string;
    version: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { art, version } = await params;
  if (!isLegalKind(art)) return { title: "Rechtliches", robots: { index: false } };
  const label = LEGAL_LABELS[art];
  return {
    title: `${label} – Version ${version} – Taskey`,
    description: `${label} – frühere Fassung ${version}.`,
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const { locale, art, version } = await params;
  if (!isLegalKind(art)) notFound();

  const doc = await ladeRechtstext(art, version);
  if (!doc) notFound();

  return <Rechtstext doc={doc} kind={art} locale={locale} />;
}
