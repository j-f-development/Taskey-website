"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import TaskeyLoader from "./TaskeyLoader";

/**
 * Zeigt das Taskey-Ladelogo kurz bei:
 *  - Initial-Load der Website
 *  - jeder Pfad-/Query-Änderung (Page-Wechsel)
 *
 * Der Loader bleibt mindestens MIN_DURATION sichtbar, damit das Branding
 * wahrnehmbar ist, und blendet mit Fade wieder aus.
 */
const MIN_DURATION = 500;
const FADE_MS = 180;

export default function RouteChangeOverlay() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    // Initial Mount: Loader ist schon visible, einfach MIN_DURATION laufen lassen
    // Jede weitere Änderung von pathname/searchParams triggert den Loader neu.
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);

    if (!initializedRef.current) {
      initializedRef.current = true;
    } else {
      setVisible(true);
      setFading(false);
    }

    showTimerRef.current = setTimeout(() => {
      setFading(true);
      fadeTimerRef.current = setTimeout(() => {
        setVisible(false);
        setFading(false);
      }, FADE_MS);
    }, MIN_DURATION);

    return () => {
      if (showTimerRef.current) clearTimeout(showTimerRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [pathname, searchParams]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Seite wird geladen"
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(2px)",
        WebkitBackdropFilter: "blur(2px)",
        zIndex: 9999,
        opacity: fading ? 0 : 1,
        transition: `opacity ${FADE_MS}ms ease-out`,
        pointerEvents: fading ? "none" : "auto",
      }}
    >
      <TaskeyLoader size={140} />
    </div>
  );
}
