import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/StructuredData";
import HomePage, { homeFaq } from "@/components/site/home/HomePage";
import { buildMetadata, pickLocale, type PageCopy } from "@/lib/i18n-metadata";

const HOME_COPY: PageCopy = {
  de: {
    title: "Taskey · Software für Gebäudereinigung (NFC, DATEV)",
    description:
      "Software für Gebäudereinigung: NFC-Zeiterfassung, Einsatzplanung, Live-Margen, Rechnungen und DATEV-Export in einer Plattform. DSGVO, Made in Germany.",
  },
  en: {
    title: "Taskey · Cleaning operations software (NFC, DATEV)",
    description:
      "Cleaning operations software: NFC time tracking, scheduling, live margins, invoicing and DATEV export in one platform. GDPR compliant, made in Germany.",
  },
  fr: {
    title: "Taskey · Logiciel de propreté (NFC, DATEV)",
    description:
      "Logiciel de propreté : pointage NFC, planification, marges en direct, facturation et export DATEV dans une seule plateforme. Conforme RGPD, Made in Germany.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    copyByLocale: HOME_COPY,
    locale: pickLocale(locale),
    path: "/",
  });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = pickLocale((await params).locale);
  return (
    <>
      <FaqJsonLd items={homeFaq(locale)} id="ld-home-faq" speakable={false} />
      <HomePage locale={locale} />
    </>
  );
}
