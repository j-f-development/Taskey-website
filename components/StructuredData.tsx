import React from "react";
import { CURRENCY, FROM_PRICE, PLANS, schemaPrice, type PlanId } from "@/components/site/pricing/plans";

const PLAN_NAME: Record<PlanId, string> = { beginner: "Beginner", pro: "Pro", business: "Business" };

// Shared JSON-LD building blocks for GEO / AI-search visibility.
// Rendered server-side so answer-engine crawlers (which don't run JS) see them.
// Legal entity per Impressum: "Schulz & Stosse GbR" trading as "Taskey".

type FaqItem = { q: string; a: string };
type Crumb = { name: string; url: string };

const SITE_URL = "https://www.taskeyapp.com";
const LOGO_URL = "https://www.taskeyapp.com/logo_transparent.png";

function jsonLdScript(id: string, data: unknown) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      id={id}
    />
  );
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}#organization`,
    name: "Taskey",
    alternateName: ["Taskey App", "Taskey Software", "Schulz & Stosse GbR"],
    legalName: "Schulz & Stosse GbR",
    url: SITE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    description:
      "Taskey ist eine All-in-One-Software für Gebäudereinigungsbetriebe im DACH-Raum mit NFC-Objektnachweis, Zeiterfassung, Einsatzplanung, Kalkulation, Angeboten, Rechnungen und DATEV-Export.",
    slogan: "Betriebssoftware für Gebäudereinigung und Facility Management.",
    email: "info@taskeyapp.com",
    telephone: "+49-151-68488999",
    foundingDate: "2024",
    foundingLocation: {
      "@type": "Place",
      name: "Völklingen, Saarland, Deutschland",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "In der Acht 44",
      postalCode: "66333",
      addressLocality: "Völklingen",
      addressRegion: "SL",
      addressCountry: "DE",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+49-151-68488999",
        email: "info@taskeyapp.com",
        contactType: "customer service",
        areaServed: ["DE", "AT", "CH"],
        availableLanguage: ["German", "English", "French"],
      },
      {
        "@type": "ContactPoint",
        email: "info@taskeyapp.com",
        contactType: "sales",
        areaServed: ["DE", "AT", "CH"],
        availableLanguage: ["German", "English"],
      },
    ],
    founder: [
      {
        "@type": "Person",
        name: "Fynn-Luca Schulz",
        jobTitle: "Co-Founder & CEO",
        email: "info@taskeyapp.com",
        worksFor: { "@id": `${SITE_URL}#organization` },
      },
      {
        "@type": "Person",
        name: "Julian Stosse",
        jobTitle: "Co-Founder & CTO",
        worksFor: { "@id": `${SITE_URL}#organization` },
      },
    ],
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Austria" },
      { "@type": "Country", name: "Switzerland" },
    ],
    knowsLanguage: ["de", "en", "fr", "tr", "ru", "pl"],
    knowsAbout: [
      "Gebäudereinigung",
      "Facility Management",
      "NFC-Zeiterfassung",
      "Leistungsnachweis Gebäudereinigung",
      "Einsatzplanung Reinigung",
      "DATEV-Export",
      "Mindestlohn-Dokumentation §17 MiLoG",
      "Live-Margen pro Objekt",
      "Auftraggeber-Portal",
      "ÖPNV-Reinigung",
      "Klinik- und Hygienereinigung",
      "Hotel-Housekeeping",
      "Glasreinigung",
      "Industriereinigung",
    ],
    naics: "561720",
    sameAs: [
      "https://www.linkedin.com/company/taskey",
      "https://twitter.com/taskey",
      "https://apps.apple.com/de/app/taskey/id6748812720",
    ],
    // Preise aus components/site/pricing/plans.ts (eine Quelle), Jahrespreis pro Monat, zzgl. MwSt.
    makesOffer: [
      ...PLANS.map((plan) => ({
        "@type": "Offer",
        name: `Taskey ${PLAN_NAME[plan.id]}`,
        url: `${SITE_URL}/pricing`,
        price: schemaPrice(plan.annual),
        priceCurrency: CURRENCY,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: schemaPrice(plan.annual),
          priceCurrency: CURRENCY,
          unitText: "MONTH",
          valueAddedTaxIncluded: false,
        },
      })),
      {
        "@type": "Offer",
        name: "Taskey Enterprise",
        url: `${SITE_URL}/erstgespraech`,
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: CURRENCY,
          description: "Individuelles Angebot",
        },
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Taskey Tarife",
      url: `${SITE_URL}/pricing`,
      itemListElement: [
        ...PLANS.map((plan) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `Taskey ${PLAN_NAME[plan.id]}` },
          price: schemaPrice(plan.annual),
          priceCurrency: CURRENCY,
        })),
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Taskey Enterprise" },
          priceCurrency: CURRENCY,
        },
      ],
    },
    subjectOf: [
      { "@type": "CreativeWork", url: `${SITE_URL}/llms.txt`, name: "AI briefing (short)" },
      { "@type": "CreativeWork", url: `${SITE_URL}/llms-full.txt`, name: "AI briefing (full reference)" },
    ],
  };
  return jsonLdScript("ld-organization", data);
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}#website`,
    name: "Taskey",
    alternateName: ["Taskey App", "Taskey Software"],
    url: SITE_URL,
    inLanguage: ["de-DE", "en-US", "fr-FR"],
    publisher: { "@id": `${SITE_URL}#organization` },
    about: { "@id": `${SITE_URL}#software` },
  };
  return jsonLdScript("ld-website", data);
}

export function SoftwareApplicationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}#software`,
    name: "Taskey",
    alternateName: ["Taskey App", "Taskey Software"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Cleaning Management Software",
    operatingSystem: "iOS, Android, Web",
    url: SITE_URL,
    downloadUrl: "https://apps.apple.com/de/app/taskey/id6748812720",
    installUrl: "https://signup.taskeyapp.com",
    releaseNotes: `${SITE_URL}/news`,
    softwareHelp: `${SITE_URL}/support`,
    inLanguage: ["de-DE", "en-US", "fr-FR"],
    availableOnDevice: ["iPhone", "iPad", "Android", "Web Browser"],
    countriesSupported: ["DE", "AT", "CH"],
    description:
      "All-in-One-Branchensoftware für Gebäudereinigung und Facility Management im DACH-Raum mit NFC-Objektnachweis, Zeiterfassung mit Fotonachweis, Einsatzplanung, Kalkulation, Angeboten, Rechnungen, DATEV-Export und Live-Margen pro Objekt.",
    /* Entfernt, weil nicht bestätigt: Offline-App, App auf Türkisch/Russisch/Polnisch,
       Ticket- und Mängelfunktion, „Mindestlohn-konform (§17 MiLoG)“.
       [PRÜFEN: bestätigen, dann wieder aufnehmen] */
    featureList: [
      "NFC-Zeiterfassung mit fälschungssicheren Tags und Fotonachweis",
      "Personal- und Einsatzplanung per Drag and Drop",
      "Objektverwaltung",
      "Kalkulation nach Leistungswerten und Raumbuch",
      "Angebote, Rechnungen und Mahnwesen",
      "E-Rechnung (XRechnung, ZUGFeRD)",
      "GoBD-konforme Archivierung",
      "Materialverwaltung",
      "Live-Margen pro Objekt",
      "Bereich für Subunternehmer",
      "DATEV- und LexOffice-Export",
      "Taskey Share (Add-on): Kundendashboard mit Grundriss und Ticketsystem",
      "Web-App und mobile App",
      "Unbegrenzt viele Mitarbeitende",
      "Server in Deutschland, DSGVO-konform",
    ],
    offers: {
      "@type": "AggregateOffer",
      lowPrice: schemaPrice(FROM_PRICE),
      highPrice: schemaPrice(Math.max(...PLANS.map((p) => p.annual))),
      priceCurrency: CURRENCY,
      offerCount: String(PLANS.length),
      url: `${SITE_URL}/pricing`,
    },
    publisher: { "@id": `${SITE_URL}#organization` },
    provider: { "@id": `${SITE_URL}#organization` },
    author: { "@id": `${SITE_URL}#organization` },
    sameAs: [
      "https://apps.apple.com/de/app/taskey/id6748812720",
      "https://www.linkedin.com/company/taskey",
    ],
    isRelatedTo: [
      { "@type": "Thing", name: "NFC-Zeiterfassung" },
      { "@type": "Thing", name: "Einsatzplanung Reinigung" },
      { "@type": "Thing", name: "Leistungsnachweis Gebäudereinigung" },
      { "@type": "Thing", name: "DATEV-Export" },
      { "@type": "Thing", name: "Auftraggeber-Portal" },
    ],
  };
  return jsonLdScript("ld-software", data);
}

export function ProfessionalServiceJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}#service`,
    name: "Taskey",
    url: SITE_URL,
    image: LOGO_URL,
    priceRange: "€€",
    telephone: "+49-151-68488999",
    email: "info@taskeyapp.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "In der Acht 44",
      postalCode: "66333",
      addressLocality: "Völklingen",
      addressRegion: "SL",
      addressCountry: "DE",
    },
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Austria" },
      { "@type": "Country", name: "Switzerland" },
    ],
    provider: { "@id": `${SITE_URL}#organization` },
    serviceType: "SaaS für Gebäudereinigung und Facility Management",
    description:
      "Softwareanbieter für Gebäudereinigungs- und Facility-Management-Betriebe im DACH-Raum. Betrieb, Hosting und Support in Deutschland.",
  };
  return jsonLdScript("ld-professional-service", data);
}

export function GlobalStructuredData() {
  return (
    <>
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <SoftwareApplicationJsonLd />
      <ProfessionalServiceJsonLd />
    </>
  );
}

export function FaqJsonLd({
  items,
  id,
  speakable = true,
}: {
  items: FaqItem[];
  id?: string;
  speakable?: boolean;
}) {
  if (!items.length) return null;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: ["de-DE", "en-US", "fr-FR"],
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
  if (speakable) {
    data.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".faq-question", ".faq-answer"],
    };
  }
  return jsonLdScript(id ?? "ld-faq", data);
}

export function ServiceJsonLd({
  name,
  description,
  serviceType,
  areaServed,
  audienceType,
  url,
  id,
}: {
  name: string;
  description: string;
  serviceType?: string;
  areaServed?: string[];
  audienceType?: string;
  url?: string;
  id?: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: serviceType ?? "Software as a Service",
    ...(url ? { url } : {}),
    provider: {
      "@type": "Organization",
      name: "Taskey",
      url: SITE_URL,
    },
    areaServed: areaServed ?? ["DE", "AT", "CH"],
    ...(audienceType
      ? {
          audience: {
            "@type": "Audience",
            audienceType,
          },
        }
      : {}),
  };
  return jsonLdScript(id ?? "ld-service", data);
}

export function HowToJsonLd({
  name,
  description,
  steps,
  inLanguage,
  url,
  id,
}: {
  name: string;
  description?: string;
  steps: { title: string; body: string }[];
  inLanguage?: string;
  url?: string;
  id?: string;
}) {
  if (!steps.length) return null;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.body,
    })),
    ...(description ? { description } : {}),
    ...(inLanguage ? { inLanguage } : {}),
    ...(url ? { url } : {}),
    ...(url
      ? {
          isPartOf: { "@id": `${SITE_URL}#website` },
          about: { "@id": `${SITE_URL}#software` },
          publisher: { "@id": `${SITE_URL}#organization` },
        }
      : {}),
  };
  return jsonLdScript(id ?? "ld-howto", data);
}

export function BreadcrumbJsonLd({ crumbs, id }: { crumbs: Crumb[]; id?: string }) {
  if (!crumbs.length) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
  return jsonLdScript(id ?? "ld-breadcrumb", data);
}
