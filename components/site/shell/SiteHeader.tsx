"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "@/components/LocaleLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { CLOSE_FACTOR, EASE_IN_OUT, EASE_OUT, durations } from "@/lib/motion";
import { CtaDemo, CtaSignup } from "../Cta";
import { DASHBOARD_URL } from "../links";
import { useCopy } from "../useCopy";
import { SHELL } from "../i18n/shell";
import FloorPlan2D from "../share/FloorPlan2D";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import styles from "./SiteHeader.module.css";

type MenuId = "features" | "guides";
const PANEL_W: Record<MenuId, number> = { features: 920, guides: 760 };

/** Pfad ohne Sprachpräfix, für aktive Links. */
function basePath(pathname: string | null) {
  return (pathname ?? "/").replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`${styles.chev} ${open ? styles.chevOpen : ""}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function SiteHeader() {
  const c = useCopy(SHELL);
  const pathname = usePathname();
  const path = basePath(pathname);
  const reduced = useReducedMotion();
  const { REVEAL } = durations(reduced);

  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [preview, setPreview] = useState(0);
  const [geo, setGeo] = useState({ left: 0, origin: 0, width: 0 });

  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const triggers = useRef<Record<MenuId, HTMLButtonElement | null>>({ features: null, guides: null });
  const panelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  /* Leiste schrumpft beim Scrollen */
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Seitenwechsel schließt alles (Vergleich beim Rendern statt im Effekt) */
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  const close = (focusTrigger = false) => {
    if (focusTrigger && open) triggers.current[open]?.focus();
    setOpen(null);
  };

  /* Panel unter seinem Button ausrichten; transform-origin = Button-Mitte */
  const place = useCallback((id: MenuId) => {
    const bar = barRef.current?.getBoundingClientRect();
    const btn = triggers.current[id]?.getBoundingClientRect();
    if (!bar || !btn) return;
    const width = Math.min(PANEL_W[id], bar.width - 16);
    const center = btn.left + btn.width / 2 - bar.left;
    const left = Math.max(8, Math.min(center - width / 2, bar.width - width - 8));
    setGeo({ left, origin: center - left, width });
  }, []);

  const toggle = (id: MenuId) => {
    if (open === id) return setOpen(null);
    place(id);
    setPreview(0);
    setOpen(id);
  };

  /* Klick außerhalb, Escape, Fokus verlässt den Header */
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggers.current[open]?.focus();
        setOpen(null);
      }
    };
    const onResize = () => place(open);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, place]);

  const onHeaderBlur = (e: React.FocusEvent) => {
    if (open && !headerRef.current?.contains(e.relatedTarget as Node | null)) close();
  };

  /* Pfeil nach unten auf dem Button öffnet und springt in das Panel */
  const onTriggerKey = (id: MenuId) => (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    if (open !== id) {
      place(id);
      setOpen(id);
    }
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("a,button")?.focus());
  };

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  const featuresActive = isActive("/features");
  const guidesActive = ["/ratgeber", "/rechner", "/news"].some(isActive);

  const navLink = (href: string, label: string) => (
    <Link href={href} className={styles.link} aria-current={isActive(href) ? "page" : undefined}>
      {label}
    </Link>
  );

  const items = c.features.items;
  const active = items[preview] ?? items[0];

  return (
    <>
      <a href="#main" className={styles.skip}>
        {c.nav.skip}
      </a>
      <header ref={headerRef} className={`${styles.header} ${scrolled ? styles.scrolled : ""}`} onBlur={onHeaderBlur}>
        <div ref={barRef} className={styles.bar}>
          <Link href="/" className={styles.logo} aria-label={c.nav.home}>
            <Logo height={24} />
          </Link>

          <nav className={styles.nav} aria-label={c.nav.label}>
            <ul>
              <li>
                <button
                  ref={(el) => {
                    triggers.current.features = el;
                  }}
                  type="button"
                  className={`${styles.link} ${featuresActive ? styles.current : ""}`}
                  aria-expanded={open === "features"}
                  aria-controls="tks-menu-features"
                  onClick={() => toggle("features")}
                  onKeyDown={onTriggerKey("features")}
                >
                  {c.nav.features}
                  <Chevron open={open === "features"} />
                </button>
              </li>
              <li>{navLink("/integrationen", c.nav.integrations)}</li>
              <li>{navLink("/about", c.nav.about)}</li>
              <li>
                <button
                  ref={(el) => {
                    triggers.current.guides = el;
                  }}
                  type="button"
                  className={`${styles.link} ${guidesActive ? styles.current : ""}`}
                  aria-expanded={open === "guides"}
                  aria-controls="tks-menu-guides"
                  onClick={() => toggle("guides")}
                  onKeyDown={onTriggerKey("guides")}
                >
                  {c.nav.guides}
                  <Chevron open={open === "guides"} />
                </button>
              </li>
              <li>{navLink("/pricing", c.nav.pricing)}</li>
            </ul>
          </nav>

          <div className={styles.right}>
            <LanguageSwitcher label={c.nav.language} />
            <a href={DASHBOARD_URL} className={styles.login}>
              {c.nav.login}
            </a>
            <CtaSignup position="header" size="sm" />
            <CtaDemo position="header" size="sm" />
          </div>

          <button
            ref={burgerRef}
            type="button"
            className={styles.burger}
            aria-expanded={mobile}
            aria-controls="tks-mobile-menu"
            aria-label={c.nav.openMenu}
            onClick={() => setMobile(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                key={open}
                ref={panelRef}
                id={open === "features" ? "tks-menu-features" : "tks-menu-guides"}
                className={styles.panel}
                style={{ left: geo.left, width: geo.width, transformOrigin: `${geo.origin}px 0px` }}
                initial={{ opacity: 0, scale: reduced ? 1 : 0.96, y: reduced ? 0 : -6 }}
                animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: REVEAL, ease: EASE_OUT } }}
                exit={{
                  opacity: 0,
                  scale: reduced ? 1 : 0.96,
                  y: reduced ? 0 : -6,
                  pointerEvents: "none",
                  transition: { duration: REVEAL * CLOSE_FACTOR, ease: EASE_IN_OUT },
                }}
              >
                {open === "features" ? (
                  <div className={styles.features}>
                    <ul className={styles.featureList}>
                      {items.map((it, i) => (
                        <li key={it.id}>
                          <Link
                            href={`/features#${it.id}`}
                            className={`${styles.featureItem} ${i === preview ? styles.featureItemOn : ""}`}
                            onMouseEnter={() => setPreview(i)}
                            onFocus={() => setPreview(i)}
                            onClick={() => setOpen(null)}
                          >
                            <b>{it.title}</b>
                            <span>{it.text}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className={styles.preview} aria-hidden="true">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.div
                          key={active.id}
                          className={styles.previewInner}
                          initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: REVEAL, ease: EASE_OUT } }}
                          exit={{ opacity: 0, transition: { duration: REVEAL * CLOSE_FACTOR, ease: EASE_IN_OUT } }}
                        >
                          {active.img ? (
                            <Image src={active.img} alt="" width={1600} height={825} sizes="420px" className={styles.previewImg} />
                          ) : (
                            <div className={styles.previewPlan}>
                              <FloorPlan2D compact animate={false} />
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <div className={styles.panelFoot}>
                      <Link href="/features" className="tks-link-arrow" onClick={() => setOpen(null)}>
                        {c.features.all} <span aria-hidden="true">→</span>
                      </Link>
                      <Link href="/pricing" className="tks-link-arrow" onClick={() => setOpen(null)}>
                        {c.features.pricing} <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className={styles.guides}>
                    <ul className={styles.featureList}>
                      {c.guides.items.map((it) => (
                        <li key={it.href}>
                          <Link href={it.href} className={styles.featureItem} onClick={() => setOpen(null)}>
                            <b>{it.title}</b>
                            <span>{it.text}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className={styles.calcs}>
                      <p className={styles.calcTitle}>{c.guides.calcTitle}</p>
                      <ul>
                        {c.guides.calcs.map((it) => (
                          <li key={it.href}>
                            <Link href={it.href} onClick={() => setOpen(null)}>
                              {it.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <MobileMenu open={mobile} onClose={() => setMobile(false)} returnFocus={burgerRef} isActive={isActive} />
    </>
  );
}
