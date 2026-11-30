"use client";

import { useEffect, useRef, useState } from "react";
import { useCopy } from "../useCopy";
import { SHARE, type ShareCopy } from "../i18n/share";
import styles from "./FloorPlan2D.module.css";

/* ==================================================================
   Taskey Share: 2D-Grundriss mit Raumstatus (reines SVG, kein three.js).
   Gezeichnet wie ein Architektenplan: Außenwand, Innenwände mit Türen,
   Türbögen, Fenster, angedeutete Möbel. Status als dezente Raumfärbung.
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
  { key: "meeting", x: 450, y: 0, w: 150, h: 150, status: "open" },
  { key: "corridor", x: 0, y: 150, w: 600, h: 50, status: "done" },
  { key: "kitchen", x: 0, y: 200, w: 140, h: 180, status: "issue" },
  { key: "wc", x: 140, y: 200, w: 90, h: 180, status: "done" },
  { key: "office3", x: 230, y: 200, w: 220, h: 180, status: "open" },
  { key: "archive", x: 450, y: 200, w: 150, h: 180, status: "done" },
];

/* ---- Architektur: Wände mit Türöffnungen, Türbögen, Fenster, Möbel ---- */
const DOOR = 36;
/** Türöffnungen in den Flurwänden (x-Start), oben bei y=150, unten bei y=200 */
const DOORS_TOP = [60, 220, 360, 556];
const DOORS_BOTTOM = [50, 166, 300, 500];

function wallWithGaps(y: number, gaps: number[]) {
  let d = "";
  let x = 0;
  for (const g of gaps) {
    d += `M${x} ${y}H${g}`;
    x = g + DOOR;
  }
  return d + `M${x} ${y}H600`;
}

const WALLS =
  wallWithGaps(150, DOORS_TOP) +
  wallWithGaps(200, DOORS_BOTTOM) +
  "M170 0V150M310 0V150M450 0V150" +
  "M140 200V380M230 200V380M450 200V380";

/** Türflügel als Viertelkreis: oben in den Raum, unten in den Flur (damit Beschriftungen frei bleiben) */
const DOOR_SWINGS =
  DOORS_TOP.map((a) => `M${a} 150V${150 - DOOR}A${DOOR} ${DOOR} 0 0 1 ${a + DOOR} 150`).join("") +
  DOORS_BOTTOM.map((a) => `M${a} 200V${200 - DOOR}A${DOOR} ${DOOR} 0 0 1 ${a + DOOR} 200`).join("");

/** Fenster in der Außenwand: [x1, x2, y] */
const WINDOWS: [number, number, number][] = [
  [30, 120, 0],
  [200, 280, 0],
  [340, 420, 0],
  [480, 570, 0],
  [30, 110, 380],
  [260, 420, 380],
  [480, 570, 380],
];

function Furniture() {
  return (
    <g className={styles.furn} aria-hidden="true">
      {/* Empfang: Theke, Stuhl, Wartebank */}
      <rect x="22" y="72" width="96" height="16" rx="3" />
      <circle cx="70" cy="100" r="7" />
      <rect x="132" y="56" width="18" height="64" rx="4" />
      {/* Büro 1.01 und 1.02: je zwei Schreibtische mit Stuhl */}
      {[185, 245, 325, 385].map((x) => (
        <g key={x}>
          <rect x={x} y="66" width="48" height="26" rx="3" />
          <circle cx={x + 24} cy="106" r="7" />
        </g>
      ))}
      {/* Besprechung: Tisch mit fünf Stühlen (rechts unten bleibt Platz für die Tür) */}
      <rect x="480" y="60" width="90" height="36" rx="10" />
      {[497, 525, 553].map((x) => (
        <circle key={x} cx={x} cy="48" r="6" />
      ))}
      {[497, 525].map((x) => (
        <circle key={x} cx={x} cy="108" r="6" />
      ))}
      {/* Teeküche: Küchenzeile mit Spüle, runder Tisch */}
      <rect x="10" y="244" width="24" height="120" rx="3" />
      <rect x="14" y="284" width="16" height="22" rx="3" className={styles.furnInner} />
      <circle cx="92" cy="318" r="20" />
      {/* WC: zwei Waschbecken, zwei Toiletten mit Trennwand */}
      <rect x="152" y="246" width="22" height="14" rx="4" />
      <rect x="196" y="246" width="22" height="14" rx="4" />
      <path d="M185 312V376" className={styles.furnLine} />
      <rect x="152" y="340" width="22" height="30" rx="9" />
      <rect x="196" y="340" width="22" height="30" rx="9" />
      {/* Büro 1.03: vier Schreibtische */}
      {[
        [250, 250],
        [345, 250],
        [250, 318],
        [345, 318],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="70" height="26" rx="3" />
          <circle cx={x + 35} cy={y + 38} r="6.5" />
        </g>
      ))}
      {/* Archiv: Regalreihen */}
      {[248, 280, 312, 344].map((y) => (
        <rect key={y} x="468" y={y} width="114" height="12" rx="2" />
      ))}
    </g>
  );
}

export const STATUS_ORDER: RoomStatus[] = ["done", "progress", "issue", "open"];

export function StatusGlyph({
  status,
  x = 0,
  y = 0,
  r = 9,
}: {
  status: RoomStatus;
  x?: number;
  y?: number;
  r?: number;
}) {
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
      viewBox="-8 -8 616 396"
      role="img"
      aria-label={`${c.title}: ${summary}`}
    >
      {/* Raumflächen: Status als dezente Färbung */}
      {ROOMS.map((r, i) => (
        <rect
          key={r.key}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          className={`${styles.floor} ${styles[r.status]}`}
          style={{ transitionDelay: `${Math.min(i, 5) * 40}ms` }}
        />
      ))}
      {!compact && <Furniture />}
      {/* Wände, Türen, Fenster */}
      <path d={WALLS} className={styles.wall} />
      <rect x="0" y="0" width="600" height="380" className={styles.outer} />
      {!compact && <path d={DOOR_SWINGS} className={styles.swing} />}
      {WINDOWS.map(([x1, x2, y]) => (
        <g key={`${x1}-${y}`} className={styles.window}>
          <rect x={x1} y={y - 4} width={x2 - x1} height="8" />
          <path d={`M${x1} ${y}H${x2}`} />
        </g>
      ))}
      {/* Beschriftung und Status-Symbol */}
      {ROOMS.map((r) =>
        r.key === "corridor" ? (
          !compact && (
            <text
              key={r.key}
              x={420}
              y={180}
              textAnchor="middle"
              className={`${styles.label} ${styles.labelMuted} ${styles.reveal}`}
            >
              {c.rooms.corridor}
            </text>
          )
        ) : compact ? (
          <g key={r.key} className={styles.reveal}>
            <StatusGlyph status={r.status} x={r.x + r.w / 2} y={r.y + r.h / 2} r={14} />
          </g>
        ) : (
          <g key={r.key} className={styles.reveal}>
            <text x={r.x + 14} y={r.y + 30} className={styles.label}>
              {c.rooms[r.key]}
            </text>
            <StatusGlyph status={r.status} x={r.x + r.w - 22} y={r.y + 25} />
          </g>
        ),
      )}
    </svg>
  );
}
