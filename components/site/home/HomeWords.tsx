"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT, durations } from "@/lib/motion";
import s from "./home.module.css";

const WORDS = ["Zeiterfassung", "Planung", "Nachweise", "Finanzen"];

/** Abstand oben, an dem der Block klebt (px), und Innenabstand oben des Abschnitts (px). */
const PIN_TOP = 24;
/** „Zeiterfassung“ bleibt nach dem Ankommen noch so lange aktiv (Anteil der Bildschirmhöhe). */
const LEAD = 0.35;

const PROOFS = [
  {
    img: "/images/beweise/beweis-1-waschbecken.webp",
    alt: "Gereinigtes Waschbecken",
    title: "Sanitär · Waschbecken geprüft",
    meta: "Bürogebäude 3. OG · 06:42 · L. K.",
  },
  {
    img: "/images/beweise/beweis-2-teekueche.webp",
    alt: "Fettfreie Arbeitsfläche in einer Teeküche",
    title: "Oberflächen · Fettfrei",
    meta: "Praxis Dr. Meier · 19:08 · M. A.",
  },
  {
    img: "/images/beweise/beweis-3-treppenhaus.webp",
    alt: "Nass gereinigtes Treppenhaus",
    title: "Bodenpflege · Nassreinigung",
    meta: "Verwaltung Treppenhaus Süd · 21:35 · S. R.",
  },
];

const IC = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "#2F5B94", strokeWidth: 2, strokeLinecap: "round" } as const;

/** Coverflow: ein Nachweis groß in der Mitte, die anderen kleiner und abgedunkelt dahinter. Wechsel nur per Klick. */
function ProofFlow() {
  const [current, setCurrent] = useState(0);
  return (
    <div className={s.flow3} role="group" aria-label="Foto-Nachweise">
      {PROOFS.map((p, i) => {
        const rel = (i - current + 3) % 3;
        const pos =
          rel === 0
            ? { transform: "translateX(0) scale(1)", zIndex: 3, opacity: 1, filter: "none" }
            : rel === 1
              ? { transform: "translateX(62%) scale(.82)", zIndex: 1, opacity: 0.75, filter: "brightness(.85)" }
              : { transform: "translateX(-62%) scale(.82)", zIndex: 1, opacity: 0.75, filter: "brightness(.85)" };
        return (
          <button
            key={p.title}
            type="button"
            className={s.proof}
            style={pos}
            aria-current={rel === 0 ? "true" : undefined}
            aria-label={rel === 0 ? p.title : `Nachweis anzeigen: ${p.title}`}
            onClick={() => setCurrent(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt={p.alt} loading="lazy" />
            <span className={s.proofBody}>
              <span className={s.proofKicker}>Foto-Nachweis</span>
              <b>{p.title}</b>
              <span className={s.proofMeta}>{p.meta}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Scene({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <>
          <div className={s.mini}>
            <div className={s.miniHead}>
              <span className={s.miniIcon}>
                <svg {...IC} aria-hidden="true">
                  <path d="M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0" />
                  <circle cx="12" cy="12" r="1" />
                </svg>
              </span>
              <div>
                <b>Eingecheckt</b>
                <span>per NFC-Tag</span>
              </div>
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.5 }}>
              <b>Bürohaus Rheinallee</b>
              <br />
              <span style={{ color: "var(--tks-muted)" }}>3. OG · Start 05:58</span>
            </div>
            <div className={s.big}>02:14 h</div>
            <span className={s.okPill}>Läuft</span>
          </div>
          <p className={s.sceneText}>
            Ein Tap am NFC-Tag, und Start, Ende und Pause sind minutengenau erfasst. Fälschungssicher und sofort im Dashboard.
          </p>
        </>
      );
    case 1:
      return (
        <>
          <div className={s.mini}>
            <div className={s.miniHead}>
              <span className={s.miniIcon}>
                <svg {...IC} aria-hidden="true">
                  <rect x="4" y="5" width="16" height="15" rx="2" />
                  <path d="M4 10h16M9 3v4M15 3v4" />
                </svg>
              </span>
              <div>
                <b>Mittwoch, 18.11.</b>
                <span>REWE Regensburg · 05:00 bis 07:00</span>
              </div>
            </div>
            <div className={s.boxBad}>
              <b>Andrea Huber</b>
              <br />
              <span>Krankmeldung</span>
            </div>
            <div aria-hidden="true" style={{ textAlign: "center", color: "#8A96A8", fontSize: 18 }}>
              ↓
            </div>
            <div className={s.boxOk}>
              <b>Tom Weber</b>
              <br />
              <span>übernimmt die Schicht</span>
            </div>
          </div>
          <p className={s.sceneText}>
            Krankmeldung um fünf Uhr morgens? Ausfall sofort sehen, Ersatz per Drag-and-Drop einplanen, Team automatisch
            informieren.
          </p>
        </>
      );
    case 2:
      return (
        <>
          <ProofFlow />
          <p className={s.sceneText}>
            Jede Leistung mit Foto, Raum, Uhrzeit und Kürzel. Für Auftraggeber und Audit revisionsfest exportierbar.
          </p>
        </>
      );
    default:
      return (
        <>
          <div className={s.mini}>
            <div className={s.miniHead}>
              <span className={s.miniIcon}>
                <svg {...IC} aria-hidden="true">
                  <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
                </svg>
              </span>
              <div>
                <b>Marge diese Woche</b>
                <span>alle Objekte</span>
              </div>
            </div>
            <div className={s.big}>+ 18,4 %</div>
            <div className={s.bars} aria-hidden="true">
              {[34, 46, 40, 58, 52, 72].map((h, i) => (
                <span key={i} style={{ height: h }} />
              ))}
            </div>
            <span className={s.okPill}>Rechnungen automatisch erstellt</span>
          </div>
          <p className={s.sceneText}>
            Einnahmen, Ausgaben und Marge pro Objekt auf einen Blick. Rechnungen entstehen jeden Monat automatisch.
          </p>
        </>
      );
  }
}

/**
 * Wortliste mit Scroll-Betonung. Der Block klebt (sticky, oben 24 px); jeder Begriff hat einen eigenen
 * Scroll-Abschnitt. Die Wechsel beginnen erst, wenn der Block oben angekommen ist; „Zeiterfassung“ bleibt
 * danach noch 35 % Bildschirmhöhe aktiv. Berechnung aus getBoundingClientRect() des Abschnitts.
 */
export default function HomeWords() {
  const secRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const { REVEAL } = durations(reduced);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const sec = secRef.current;
      const st = stickyRef.current;
      if (!sec || !st) return;
      const r = sec.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(sec).paddingTop) || 0;
      const travelled = PIN_TOP - pad - r.top; // > 0, sobald der Block oben klebt
      const total = r.height - pad - st.offsetHeight; // Strecke, solange er klebt
      const lead = window.innerHeight * LEAD;
      let i = 0;
      if (travelled > lead && total > lead) {
        const p = (travelled - lead) / (total - lead);
        i = Math.max(0, Math.min(WORDS.length - 1, Math.floor(p * WORDS.length)));
      }
      setActive((a) => (a === i ? a : i));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="tks-page">
      <section ref={secRef} className={s.words} aria-label="Zeiterfassung, Planung, Nachweise, Finanzen">
        <div ref={stickyRef} className={s.wordsSticky}>
          <ul className={`tks-display ${s.wordList}`}>
            {WORDS.map((w, i) => (
              <li key={w} className={`${s.word} ${i === active ? s.wordActive : ""}`} aria-current={i === active ? "true" : undefined}>
                {w}
                <span aria-hidden className={`tks-dot ${s.wdot}`} />
              </li>
            ))}
          </ul>
          <div className={s.wordCard}>
            <div className={`tks-dots ${s.wordCardDots}`} aria-hidden="true" />
            <motion.div
              key={active}
              className={s.scene}
              initial={{ opacity: 0, y: reduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: REVEAL, ease: EASE_OUT }}
            >
              <Scene index={active} />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
