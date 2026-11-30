"use client";

import { useEffect, useRef, useState } from "react";
import { useCopy } from "../useCopy";
import { SHARE, type ShareCopy } from "../i18n/share";
import styles from "./FloorPlan2D.module.css";

/* ==================================================================
   Taskey Share: 2D-Grundriss mit Raumstatus (reines SVG, kein three.js).
   Status = Farbe UND Symbol, damit es auch ohne Farbsehen lesbar ist.
   Beim ersten Sichtbarwerden färben sich die Räume nacheinander ein
   (Reveal, 40 ms Stagger, max. 6 Schritte). Ohne Bewegung: sofort fertig.
   ================================================================== */

export type RoomStatus = "done" | "progress" | "issue" | "open";

type Room = { key: keyof ShareCopy["rooms"]; x: number; y: number; w: number; h: number; status: RoomStatus };

const ROOMS: Room[] = [
  { key: "reception", x: 0, y: 0, w: 170, h: 150, status: "done" },
  { key: "office1", x: 170, y: 0, w: 140, h: 150, status: "done" },
  { key: "office2", x: 310, y: 0, w: 140, h: 150, status: "progress" },
  { key: "meeting", x: 450, y: 0, w: 150, h: 190, status: "open" },
  { key: "corridor", x: 0, y: 150, w: 450, h: 50, status: "done" },
  { key: "kitchen", x: 0, y: 200, w: 140, h: 180, status: "issue" },
  { key: "wc", x: 140, y: 200, w: 90, h: 180, status: "done" },
  { key: "office3", x: 230, y: 200, w: 220, h: 180, status: "open" },
  { key: "archive", x: 450, y: 190, w: 150, h: 190, status: "done" },
];

export const STATUS_ORDER: RoomStatus[] = ["done", "progress", "issue", "open"];

export function StatusGlyph({ status, x = 0, y = 0, r = 9 }: { status: RoomStatus; x?: number; y?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className={styles[`g_${status}`]} aria-hidden="true">
      <circle r={r} />
      {status === "done" && <path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.38} L${r * 0.5} ${-r * 0.36}`} />}
      {status === "progress" && <path d={`M0 ${-r * 0.55} V0 L${r * 0.4} ${r * 0.28}`} />}
      {status === "issue" && (
        <>
          <path d={`M0 ${-r * 0.5} V${r * 0.12}`} />
          <circle className={styles.dot} cy={r * 0.45} r={r * 0.1} />
        </>
      )}
    </g>
  );
}

export function StatusLegend({ compact = false }: { compact?: boolean }) {
  const c = useCopy(SHARE);
  return (
    <ul className={`${styles.legend} ${compact ? styles.legendCompact : ""}`}>
      {STATUS_ORDER.map((s) => (
        <li key={s}>
          <svg width="18" height="18" viewBox="-10 -10 20 20" aria-hidden="true">
            <StatusGlyph status={s} />
          </svg>
          {c.status[s]}
        </li>
      ))}
    </ul>
  );
}

export default function FloorPlan2D({ compact = false, animate = true }: { compact?: boolean; animate?: boolean }) {
  const c = useCopy(SHARE);
  const ref = useRef<SVGSVGElement>(null);
  const [shown, setShown] = useState(!animate);

  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    // Bei reduzierter Bewegung schaltet CSS die Übergänge ab, der Wechsel ist dann sofort.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animate]);

  const summary = STATUS_ORDER.map((s) => `${ROOMS.filter((r) => r.status === s).length} ${c.status[s]}`).join(", ");

  return (
    <svg
      ref={ref}
      className={`${styles.plan} ${shown ? styles.shown : ""} ${compact ? styles.compact : ""}`}
      viewBox="-4 -4 608 388"
      role="img"
      aria-label={`${c.title}: ${summary}`}
    >
      <rect x="-2" y="-2" width="604" height="384" rx="10" className={styles.shell} />
      {ROOMS.map((r, i) => (
        <g
          key={r.key}
          className={`${styles.room} ${styles[r.status]}`}
          style={{ transitionDelay: `${Math.min(i, 5) * 40}ms` }}
        >
          <rect x={r.x + 3} y={r.y + 3} width={r.w - 6} height={r.h - 6} rx="6" />
          {!compact && r.key !== "corridor" && (
            <>
              <text x={r.x + 14} y={r.y + 28} className={styles.label}>
                {c.rooms[r.key]}
              </text>
              <StatusGlyph status={r.status} x={r.x + r.w - 22} y={r.y + 23} />
            </>
          )}
          {compact && r.key !== "corridor" && <StatusGlyph status={r.status} x={r.x + r.w / 2} y={r.y + r.h / 2} r={14} />}
        </g>
      ))}
    </svg>
  );
}
