"use client";

import { usePathname } from "next/navigation";
import Pill, { type PillVariant } from "./Pill";
import { DEMO_PATH, pageKey, signupUrl } from "./links";
import { useCopy } from "./useCopy";
import { SHELL } from "./i18n/shell";

/* ==================================================================
   Die zwei CTAs der Website. Beschriftung, Ziel und Event kommen immer
   von hier, damit sie auf jeder Seite gleich sind.
   - primär:   „Erstgespräch buchen“ → /erstgespraech
   - sekundär: „Kostenlos starten“   → signup.taskeyapp.com (mit UTM)
   ================================================================== */

type Props = {
  /** Stelle auf der Seite für Tracking und UTM, z. B. "hero", "closing" */
  position: string;
  variant?: PillVariant;
  size?: "md" | "sm";
  className?: string;
  onClick?: () => void;
  /** Pfeil hinter dem Text */
  arrow?: boolean;
};

function Arrow({ external }: { external?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {external ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M5 12h14M13 5l7 7-7 7" />}
    </svg>
  );
}

export function CtaDemo({ position, variant = "primary", size, className, onClick, arrow }: Props) {
  const c = useCopy(SHELL).cta;
  return (
    <Pill
      href={DEMO_PATH}
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
      track={{ event: "cta_erstgespraech_click", position }}
    >
      {c.demo}
      {arrow && <Arrow />}
    </Pill>
  );
}

export function CtaSignup({ position, variant = "secondary", size, className, onClick, arrow }: Props) {
  const c = useCopy(SHELL).cta;
  const pathname = usePathname();
  return (
    <Pill
      href={signupUrl(`${pageKey(pathname)}_${position}`)}
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
      newTab={false}
      track={{ event: "cta_signup_click", position }}
    >
      {c.signup}
      {arrow && <Arrow external />}
    </Pill>
  );
}
