"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/lib/i18n-metadata";

/** Wählt in Clientkomponenten die Texte der aktiven Sprache (Fallback Deutsch). */
export function useCopy<T>(copy: Record<Locale, T>): T {
  const { language } = useLanguage();
  return copy[language as Locale] ?? copy.de;
}

/** Aktive Sprache in Clientkomponenten. */
export function useLocale(): Locale {
  const { language } = useLanguage();
  return (language as Locale) ?? "de";
}
