"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "@/components/LocaleLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { CLOSE_FACTOR, EASE_IN_OUT, EASE_OUT, durations } from "@/lib/motion";
import { CtaDemo, CtaSignup } from "../Cta";
import { DASHBOARD_URL } from "../links";
import { useCopy } from "../useCopy";
import { SHELL } from "../i18n/shell";
import Logo from "./Logo";
import styles from "./MobileMenu.module.css";

type Section = "features" | "guides";

/**
 * Vollbild-Menü für Handy und Tablet. Öffnet aus dem Burger-Button (oben rechts)
 * und schrumpft dorthin zurück. Fokus bleibt im Dialog, Escape schließt,
 * danach liegt der Fokus wieder auf dem Burger.
 */
export default function MobileMenu({
  open,
  onClose,
  returnFocus,
  isActive,
}: {
  open: boolean;
  onClose: () => void;
  returnFocus: RefObject<HTMLButtonElement | null>;
  isActive: (href: string) => boolean;
}) {
  const c = useCopy(SHELL);
  const reduced = useReducedMotion();
  const { REVEAL } = durations(reduced);
  const [section, setSection] = useState<Section | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  /* Beim Schließen klappt das Akkordeon zu (Vergleich beim Rendern statt im Effekt) */
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (!open) setSection(null);
  }

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => closeRef.current?.focus());
      return () => {
        document.body.style.overflow = prev;
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      returnFocus.current?.focus();
    }
  }, [open, returnFocus]);

  /* Escape und Fokusfalle */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!nodes || nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const group = (id: Section, label: string, children: React.ReactNode) => (
    <li className={styles.group}>
      <button
        type="button"
        className={styles.row}
        aria-expanded={section === id}
        aria-controls={`tks-m-${id}`}
        onClick={() => setSection(section === id ? null : id)}
      >
        {label}
        <svg className={section === id ? styles.chevOpen : styles.chev} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <AnimatePresence initial={false}>
        {section === id && (
          <motion.ul
            id={`tks-m-${id}`}
            className={styles.sub}
            initial={{ opacity: 0, y: reduced ? 0 : -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: REVEAL, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: REVEAL * CLOSE_FACTOR, ease: EASE_IN_OUT } }}
          >
            {children}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );

  const link = (href: string, label: string) => (
    <li>
      <Link href={href} className={styles.row} aria-current={isActive(href) ? "page" : undefined} onClick={onClose}>
        {label}
      </Link>
    </li>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          ref={dialogRef}
          id="tks-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={c.nav.label}
          className={styles.dialog}
          onKeyDown={onKeyDown}
          style={{ transformOrigin: "calc(100% - 36px) 36px" }}
          initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: REVEAL, ease: EASE_OUT } }}
          exit={{ opacity: 0, scale: reduced ? 1 : 0.94, transition: { duration: REVEAL * CLOSE_FACTOR, ease: EASE_IN_OUT } }}
        >
          <div className={styles.top}>
            <Link href="/" aria-label={c.nav.home} onClick={onClose}>
              <Logo height={22} />
            </Link>
            <button ref={closeRef} type="button" className={styles.close} aria-label={c.nav.closeMenu} onClick={onClose}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <nav className={styles.body} aria-label={c.nav.label}>
            <ul className={styles.list}>
              {group(
                "features",
                c.nav.features,
                <>
                  {c.features.items.map((it) => (
                    <li key={it.id}>
                      <Link href={`/features#${it.id}`} onClick={onClose}>
                        <b>{it.title}</b>
                        <span>{it.text}</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/features" onClick={onClose}>
                      <b>{c.features.all} →</b>
                    </Link>
                  </li>
                </>,
              )}
              {link("/integrationen", c.nav.integrations)}
              {link("/about", c.nav.about)}
              {group(
                "guides",
                c.nav.guides,
                <>
                  {c.guides.items.map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} onClick={onClose}>
                        <b>{it.title}</b>
                        <span>{it.text}</span>
                      </Link>
                    </li>
                  ))}
                </>,
              )}
              {link("/pricing", c.nav.pricing)}
            </ul>

            <div className={styles.meta}>
              <LanguageSwitcher label={c.nav.language} />
              <a href={DASHBOARD_URL} className={styles.login}>
                {c.nav.login}
              </a>
            </div>
          </nav>

          <div className={styles.ctas}>
            <CtaDemo position="mobile_menu" onClick={onClose} className={styles.cta} />
            <CtaSignup position="mobile_menu" onClick={onClose} className={styles.cta} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
