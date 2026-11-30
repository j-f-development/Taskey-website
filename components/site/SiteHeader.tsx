"use client";

import Link from "@/components/LocaleLink";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CLOSE_FACTOR, EASE_IN_OUT, EASE_OUT, durations } from "@/lib/motion";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import Pill, { DASHBOARD_URL, DEMO_PATH } from "./Pill";

const LABELS = {
  de: { start: "Start", integrations: "Integrationen", demo: "Demo buchen", menu: "Menü", nav: "Hauptnavigation", home: "Taskey Startseite" },
  en: { start: "Home", integrations: "Integrations", demo: "Book a demo", menu: "Menu", nav: "Main navigation", home: "Taskey home" },
  fr: { start: "Accueil", integrations: "Intégrations", demo: "Réserver une démo", menu: "Menu", nav: "Navigation principale", home: "Accueil Taskey" },
} as const;

/** Logo-Symbol + „taskey.“ */
export function Logo({ size = 24, tone = "navy" }: { size?: number; tone?: "navy" | "white" }) {
  const w = Math.round(size * 1.25);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/brand/logo/taskey-symbol-${tone}.svg`}
        alt=""
        width={w}
        height={Math.round(w * 0.774)}
        style={{ width: w, height: "auto", display: "block" }}
      />
      <span className="tks-word" style={{ fontSize: size }}>
        taskey<span>.</span>
      </span>
    </>
  );
}

export default function SiteHeader() {
  const { t, language } = useLanguage();
  const L = LABELS[language] ?? LABELS.de;
  const pathname = usePathname() ?? "/";
  const path = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";

  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = useState("100% 0%");
  const reduced = useReducedMotion();
  const { REVEAL } = durations(reduced);

  const links = [
    { href: "/", label: L.start },
    { href: "/features", label: t("nav.features") },
    { href: "/pricing", label: t("nav.pricing") },
    { href: "/integrationen", label: L.integrations },
    { href: "/about", label: t("nav.about") },
  ];
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  const toggle = () => {
    const r = btnRef.current?.getBoundingClientRect();
    if (r) setOrigin(`${r.left + r.width / 2}px ${r.top + r.height / 2}px`);
    setOpen((o) => !o);
  };

  useEffect(() => {
    // Seitenwechsel schließt das Menü
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="tks tks-page" style={{ position: "relative", zIndex: 70 }}>
      <header className="tks-header">
        <Link href="/" className="tks-logo" aria-label={L.home}>
          <Logo />
        </Link>

        <nav aria-label={L.nav} className="tks-nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="tks-header-actions">
          <LanguageSwitcher tone="light" />
          <Pill href={DEMO_PATH} variant="secondary" size="sm">
            {L.demo}
          </Pill>
          <Pill href={DASHBOARD_URL} variant="primary" size="sm">
            {t("header.login")}
          </Pill>
        </div>

        <button
          ref={btnRef}
          type="button"
          className="tks-menu-btn"
          onClick={toggle}
          aria-label={L.menu}
          aria-expanded={open}
          style={{ position: "relative", zIndex: 80 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            {open ? (
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="tks-mobile-menu"
            style={{ transformOrigin: origin }}
            initial={{ opacity: 0, scale: reduced ? 1 : 0.9 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: REVEAL, ease: EASE_OUT } }}
            exit={{
              opacity: 0,
              scale: reduced ? 1 : 0.9,
              pointerEvents: "none",
              transition: { duration: REVEAL * CLOSE_FACTOR, ease: EASE_IN_OUT },
            }}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="tks-mobile-link"
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
              <LanguageSwitcher tone="light" />
              <Pill href={DEMO_PATH} variant="secondary" onClick={() => setOpen(false)}>
                {L.demo}
              </Pill>
              <Pill href={DASHBOARD_URL} variant="primary" onClick={() => setOpen(false)}>
                {t("header.login")}
              </Pill>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
