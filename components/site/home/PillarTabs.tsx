"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import type { HomeCopy } from "@/components/site/i18n/home";
import s from "./sections.module.css";

/* ==================================================================
   Vier Säulen als ARIA-Tabs (Pfeiltasten, Pos1/Ende, automatische
   Aktivierung). Das Panel wechselt mit Reveal (700 ms, Fade + kleiner
   Versatz Richtung gewählter Tab). Die Karte kommt als Server-Slot.
   Wechselt alle 3 Sekunden automatisch zum nächsten Punkt, solange der
   Bereich sichtbar ist. Pause bei Maus darüber oder Tastaturfokus; nach
   einem Klick auf einen Punkt bleibt die Auswahl stehen. Bei reduzierter
   Bewegung kein automatischer Wechsel.
   ================================================================== */

type Pillars = HomeCopy["pillars"];

/** Takt des automatischen Wechsels; die Wachs-Animation des Punkts läuft genau so lang. */
const CYCLE_MS = 3000;

/** Tipp-Animation „NFC gegen Papier“. Läuft nur, solange sie sichtbar ist. */
function Race({ p }: { p: Pillars["items"][1] }) {
  const fast = p.fast ?? "";
  const slow = p.slow ?? "";
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState({ f: 0, s: 0 });

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    let tick = 0;
    let f = 0;
    let sl = 0;
    const run = () => {
      timer = window.setInterval(() => {
        tick++;
        if (f >= fast.length && tick > fast.length + 50) {
          tick = f = sl = 0;
        } else {
          f = Math.min(fast.length, f + 1);
          if (tick % 4 === 0) sl = Math.min(slow.length, sl + 1);
        }
        setN({ f, s: sl });
      }, 55);
    };
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) run();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [reduced, fast, slow]);

  const f = reduced ? fast.length : n.f;
  const sl = reduced ? Math.round(slow.length * 0.3) : n.s;
  return (
    <div ref={ref} className={s.race}>
      <span className={s.raceLabel}>{p.fastLabel}</span>
      <code className={s.raceText} aria-label={fast}>
        <span aria-hidden="true">{fast.slice(0, f)}</span>
        <i aria-hidden="true" />
      </code>
      <span className={`${s.raceLabel} ${s.raceSlow}`}>{p.slowLabel}</span>
      <code className={`${s.raceText} ${s.raceSlow}`} aria-label={slow}>
        <span aria-hidden="true">{slow.slice(0, sl)}</span>
        <i aria-hidden="true" />
      </code>
    </div>
  );
}

function Proof({ p }: { p: Pillars["items"][2] }) {
  return (
    <div className={s.proofVis}>
      <div className={`${s.proofCard} ${s.proofIn}`}>
        <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="19" fill="#e3f2e9" stroke="#1f7a4d" strokeWidth="2" />
          <path
            className={s.proofCheck}
            pathLength={1}
            d="M12 20.5l5.5 5.5L28.5 15"
            fill="none"
            stroke="#1f7a4d"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{p.proof}</span>
      </div>
      <ul className={s.chips}>
        {p.chips?.map((c, i) => (
          <li key={c} className={s.chipIn} style={{ ["--k" as string]: i }}>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Schematischer Vergleich ohne Zahlen: Preis pro Kopf steigt, Taskey bleibt flach. */
function Fair({ p }: { p: Pillars["items"][3] }) {
  return (
    <figure className={s.fair}>
      <svg viewBox="0 0 400 240" role="img" aria-label={`${p.perHead}, ${p.flat}. ${p.note}`}>
        <line x1="40" y1="210" x2="390" y2="210" stroke="#c9d1dc" strokeWidth="2" />
        <line x1="40" y1="20" x2="40" y2="210" stroke="#c9d1dc" strokeWidth="2" />
        <path
          d="M40 200 L90 200 L90 178 L140 178 L140 156 L190 156 L190 134 L240 134 L240 112 L290 112 L290 90 L340 90 L340 68 L390 68"
          fill="none"
          stroke="#8a95a5"
          strokeWidth="4"
          strokeLinejoin="round"
          pathLength={1}
          className={s.fairDrawSlow}
        />
        <path d="M40 150 H390" fill="none" stroke="#2f5b94" strokeWidth="5" strokeLinecap="round" pathLength={1} className={s.fairDraw} />
        <text x="390" y="56" textAnchor="end" className={`${s.fairLabelMuted} ${s.fairFadeLate}`}>
          {p.perHead}
        </text>
        <text x="390" y="140" textAnchor="end" className={`${s.fairLabel} ${s.fairFade}`}>
          {p.flat}
        </text>
        <text x="390" y="232" textAnchor="end" className={s.fairAxis}>
          {p.axis} →
        </text>
      </svg>
      <figcaption>{p.note}</figcaption>
    </figure>
  );
}

export default function PillarTabs({ copy, map }: { copy: Pillars; map: ReactNode }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const items = copy.items;
  const cur = items[active];
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !reduced && !stopped && !paused && visible;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      setDir(1);
      setActive((a) => (a + 1) % items.length);
    }, CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, running, items.length]);

  const select = (i: number, focus = false) => {
    const next = (i + items.length) % items.length;
    setDir(next >= active ? 1 : -1);
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const k = e.key;
    if (k === "ArrowDown" || k === "ArrowRight") select(active + 1, true);
    else if (k === "ArrowUp" || k === "ArrowLeft") select(active - 1, true);
    else if (k === "Home") select(0, true);
    else if (k === "End") select(items.length - 1, true);
    else return;
    setStopped(true);
    e.preventDefault();
  };

  return (
    <div
      ref={root}
      className={s.pGrid}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className={s.pTabsWrap} style={{ ["--i" as string]: active, ["--cycle" as string]: `${CYCLE_MS}ms` }}>
        {/* Zeitleiste links: Linie mit Knoten je Wort, blauer Punkt gleitet zum aktiven Thema */}
        <span className={s.pRail} aria-hidden="true">
          <span className={s.pRailFill} />
        </span>
        {items.map((p, i) => (
          <span
            key={p.id}
            className={`${s.pNode} ${i <= active ? s.pNodeOn : ""}`}
            style={{ ["--n" as string]: i }}
            aria-hidden="true"
          />
        ))}
        <span className={s.pDot} aria-hidden="true">
          {/* Wächst während der 3 Sekunden bis zum nächsten Wechsel; neu gestartet bei jedem Wechsel */}
          <span key={`${active}-${running}`} className={running ? s.pDotGrow : undefined} />
        </span>
        <div className={s.pTabs} role="tablist" aria-label={copy.title} aria-orientation="vertical">
          {items.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`pillar-tab-${p.id}`}
              aria-selected={active === i}
              aria-controls={`pillar-panel-${p.id}`}
              tabIndex={active === i ? 0 : -1}
              className={active === i ? s.pTabOn : undefined}
              onClick={() => {
                setStopped(true);
                select(i);
              }}
              onKeyDown={onKey}
            >
              {p.word}
            </button>
          ))}
        </div>
      </div>
      <div
        key={cur.id}
        className={`${s.pPanel} ${s[`p_${cur.id}`]}`}
        style={{ ["--from" as string]: `${dir * 16}px` }}
        id={`pillar-panel-${cur.id}`}
        role="tabpanel"
        aria-labelledby={`pillar-tab-${cur.id}`}
        tabIndex={0}
      >
        <div className={s.pVis}>
          {cur.id === "sicher" && <div className={s.pMap}>{map}</div>}
          {cur.id === "schnell" && <Race p={cur} />}
          {cur.id === "belegbar" && <Proof p={cur} />}
          {cur.id === "fair" && <Fair p={cur} />}
        </div>
        <p>{cur.text}</p>
      </div>
    </div>
  );
}
