"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CtaDemo, CtaSignup } from "../Cta";
import { DEMO_PATH } from "../links";
import styles from "./MobileCtaBar.module.css";

const CONSENT_KEY = "taskey-cookie-consent";

function consentGiven() {
  try {
    return localStorage.getItem(CONSENT_KEY) !== null;
  } catch {
    return true;
  }
}

/**
 * Schmale CTA-Leiste unten, nur auf kleinen Bildschirmen (CSS).
 * Sichtbar ab dem zweiten Bildschirm, versteckt solange das Cookie-Banner offen ist,
 * sobald der Footer im Bild ist und auf der Erstgespräch-Seite selbst.
 */
export default function MobileCtaBar() {
  const pathname = usePathname() ?? "/";
  const onDemoPage = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") === DEMO_PATH;
  const [scrolledPast, setScrolledPast] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(true);

  useEffect(() => {
    const sync = () => setCookieOpen(!consentGiven());
    sync();
    window.addEventListener("taskey-cookie-consent-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("taskey-cookie-consent-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolledPast(window.scrollY > window.innerHeight * 0.9));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  if (onDemoPage) return null;
  const visible = scrolledPast && !footerVisible && !cookieOpen;

  return (
    <div className={`${styles.bar} ${visible ? styles.visible : ""}`} aria-hidden={!visible} inert={!visible}>
      <CtaSignup position="mobile_bar" className={styles.cta} />
      <CtaDemo position="mobile_bar" className={styles.cta} arrow />
    </div>
  );
}
