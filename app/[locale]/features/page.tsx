import type { Metadata } from "next";
import FeaturesPageContent from "@/components/site/features/FeaturesPage";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { FaqJsonLd } from "@/components/StructuredData";
import { FEATURES_PAGE } from "@/components/site/i18n/features";
import { buildMetadata, pickLocale, canonical, type PageCopy } from "@/lib/i18n-metadata";

const COPY: PageCopy = {
  de: {
    title: "Funktionen · Reinigungssoftware, Zeiterfassung, Einsatzplanung & Rechnungsprogramm | Taskey",
    description:
      "Alle Funktionen von Taskey: Reinigungssoftware mit NFC Zeiterfassung, Einsatzplanung, Rechnungsprogramm, Kundenportal, digitalem Leistungsnachweis, Kalkulationssoftware und DATEV Export. Für Gebäudereinigung und Facility Management.",
  },
  en: {
    title: "Features · cleaning management software, time tracking, scheduling & invoicing | Taskey",
    description:
      "All Taskey features: cleaning management software with NFC time tracking, staff scheduling, invoicing, client portal, proof of service, estimating and DATEV export. Cleaning business software for commercial and janitorial operations.",
  },
  fr: {
    title: "Fonctionnalités · logiciel de propreté, pointage, planning & facturation | Taskey",
    description:
      "Toutes les fonctionnalités Taskey : logiciel de propreté avec pointage NFC des agents de nettoyage, planning, facturation, portail client, contrôle qualité, devis et export DATEV. Pour entreprises de nettoyage et facility management.",
  },
};

const CRUMB_LABELS: Record<"de" | "en" | "fr", { home: string; features: string }> = {
  de: { home: "Home", features: "Funktionen" },
  en: { home: "Home", features: "Features" },
  fr: { home: "Accueil", features: "Fonctionnalités" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    copyByLocale: COPY,
    locale: pickLocale(locale),
    path: "/features",
  });
}

export default async function FeaturesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = pickLocale(locale);
  const crumbs = CRUMB_LABELS[loc];

  return (
    <>
      <BreadcrumbSchema
        crumbs={[
          { name: crumbs.home, url: canonical("/", loc) },
          { name: crumbs.features, url: canonical("/features", loc) },
        ]}
      />
      <FaqJsonLd items={FEATURES_PAGE[loc].faq} id="ld-features-faq" speakable={false} />
      <FeaturesPageContent locale={loc} />
    </>
  );
}
