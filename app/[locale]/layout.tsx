import SiteHeader from "@/components/site/shell/SiteHeader";
import SiteFooter from "@/components/site/shell/SiteFooter";
import MobileCtaBar from "@/components/site/shell/MobileCtaBar";
import ContactTracker from "@/components/site/shell/ContactTracker";
import CookieConsent from "@/components/CookieConsent";
import { LanguageProvider } from "@/context/LanguageContext";
import { notFound } from "next/navigation";

const SUPPORTED = ["de", "en", "fr"] as const;
type SupportedLocale = (typeof SUPPORTED)[number];

export function generateStaticParams() {
  return SUPPORTED.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!SUPPORTED.includes(locale as SupportedLocale)) {
    notFound();
  }

  return (
    <LanguageProvider initialLanguage={locale as SupportedLocale}>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="tks-main">
        {children}
      </main>
      <SiteFooter />
      <MobileCtaBar />
      <CookieConsent />
      <ContactTracker />
    </LanguageProvider>
  );
}
