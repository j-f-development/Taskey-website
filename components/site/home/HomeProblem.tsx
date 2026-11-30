"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { OPEN_FEATURE_EVENT } from "@/components/home/feature-window/features";
import { Dot } from "@/components/site/Dotted";
import s from "./home.module.css";

const BLUE = "#2F5B94";
const NAVY = "#10233C";
const RED = "#D9484C";
const GREY = "#B9C2CF";
const SW = 2.2;

/** Illustrationen aus der Referenz (Linienstärke 2,2 px, runde Enden). */
function IllTimesheet() {
  return (
    <svg width="200" height="110" viewBox="0 0 220 120" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 12h48l14 14v82H24z" stroke={NAVY} strokeWidth={SW} />
      <path d="M72 12v14h14" stroke={NAVY} strokeWidth={SW} />
      <path d="M36 44h26M36 60h36M36 76h36M36 92h22" stroke={GREY} strokeWidth={SW} />
      <path d="M100 54h26m-7-7 7 7-7 7M126 72h-26m7-7-7 7 7 7" stroke={RED} strokeWidth={SW} />
      <rect x="140" y="20" width="60" height="82" rx="8" stroke={BLUE} strokeWidth={SW} />
      <path d="M140 40h60M140 60h60M140 80h60M160 20v82M180 20v82" stroke={BLUE} strokeWidth="1.6" opacity=".4" />
    </svg>
  );
}

function IllTools() {
  return (
    <svg width="220" height="110" viewBox="0 0 240 110" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 30h40a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H36l-9 8v-8h-9a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" stroke={BLUE} strokeWidth={SW} />
      <path d="M26 42h24M26 52h16" stroke={BLUE} strokeWidth={SW} />
      <path d="M70 48h10" stroke={RED} strokeWidth={SW} strokeDasharray="3 4" />
      <path d="m84 44 7 7m0-7-7 7" stroke={RED} strokeWidth={SW} />
      <rect x="102" y="20" width="36" height="58" rx="8" stroke={NAVY} strokeWidth={SW} />
      <circle cx="120" cy="42" r="8" stroke={NAVY} strokeWidth={SW} />
      <path d="M120 38v4l3 2M114 68h12" stroke={NAVY} strokeWidth={SW} />
      <path d="M150 48h10" stroke={RED} strokeWidth={SW} strokeDasharray="3 4" />
      <path d="m164 44 7 7m0-7-7 7" stroke={RED} strokeWidth={SW} />
      <path d="M184 20h34v56l-6-5-5 5-6-5-6 5-5-5-6 5z" stroke={NAVY} strokeWidth={SW} />
      <path d="M192 34h18M192 46h18M192 58h10" stroke={GREY} strokeWidth={SW} />
    </svg>
  );
}

function IllCalculator() {
  return (
    <svg width="180" height="120" viewBox="0 0 200 130" fill="none" strokeLinecap="round" aria-hidden="true">
      <text x="28" y="64" fontFamily="Archivo" fontWeight="800" fontSize="36" fill="#D5DBE3">
        €
      </text>
      <text x="148" y="98" fontFamily="Archivo" fontWeight="800" fontSize="30" fill="#D5DBE3">
        €
      </text>
      <rect x="70" y="10" width="60" height="110" rx="12" stroke={NAVY} strokeWidth={SW} />
      <rect x="80" y="20" width="40" height="24" rx="5" stroke={NAVY} strokeWidth="2" />
      <text x="100" y="39" textAnchor="middle" fontFamily="Archivo" fontWeight="800" fontSize="18" fill={RED}>
        ?
      </text>
      <g fill={NAVY}>
        {[62, 80, 98].flatMap((cy) => [85, 100, 115].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.2" />))}
      </g>
    </svg>
  );
}

const PROBLEMS = [
  { title: "Stundenzettel und Excel-Chaos", link: "Gelöst mit Zeiterfassung", feature: "zeiterfassung", Ill: IllTimesheet },
  { title: "Drei Tools, nichts verbunden", link: "Gelöst mit Personalplanung", feature: "personalplanung", Ill: IllTools },
  { title: "Keine Ahnung, was sich lohnt", link: "Gelöst mit Finanzplanung", feature: "finanzplanung", Ill: IllCalculator },
];

/** Takt der „Datenpakete“ je Linie (links, Mitte, rechts): eigene Dauer und versetzter Start, nie synchron. */
const PACKETS = [
  { dur: 3.4, delay: 0.2 },
  { dur: 4.1, delay: 1.3 },
  { dur: 3.7, delay: 2.2 },
];
/** Linke und rechte Linie enden knapp neben der Satzmitte. */
const END_OFFSET = 14;

/**
 * Drei Linien von der Mitte unter jeder Karte zur Mitte des Satzes.
 * Spuren dauerhaft (30 %), darüber je ein Datenpaket im eigenen Takt (CSS-Animation, siehe .packet).
 * Start- und Endpunkte aus den echten Positionen (getBoundingClientRect), bei Größenänderung neu.
 * Auf dem Handy (Karten untereinander) ausgeblendet.
 */
function FlowLines({ gridRef, targetRef }: { gridRef: React.RefObject<HTMLDivElement | null>; targetRef: React.RefObject<HTMLElement | null> }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    const grid = gridRef.current;
    const target = targetRef.current;
    if (!svg || !grid || !target) return;
    const layout = () => {
      const cards = Array.from(grid.children).slice(0, 3) as HTMLElement[];
      const sr = svg.getBoundingClientRect();
      if (cards.length < 3 || sr.width === 0) return;
      const tr = target.getBoundingClientRect();
      const h = sr.height;
      svg.setAttribute("viewBox", `0 0 ${sr.width} ${h}`);
      const mid = tr.left + tr.width / 2 - sr.left;
      const ends = [mid - END_OFFSET, mid, mid + END_OFFSET];
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const sx = r.left + r.width / 2 - sr.left;
        const ex = ends[i];
        const bend = sx < ex ? -12 : 12;
        const d =
          i === 1
            ? `M ${sx} 0 L ${ex} ${h - 2}`
            : `M ${sx} 0 C ${sx} ${h * 0.625}, ${ex + bend} ${h * 0.47}, ${ex} ${h - 2}`;
        // Spur und Paket haben denselben Pfad
        pathRefs.current[i]?.setAttribute("d", d);
        pathRefs.current[i + 3]?.setAttribute("d", d);
      });
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(svg);
    ro.observe(grid);
    return () => ro.disconnect();
  }, [gridRef, targetRef]);

  return (
    <svg ref={svgRef} className={s.flow} fill="none" strokeLinecap="round" aria-hidden="true" focusable="false">
      {[0, 1, 2].map((i) => (
        <path key={`t${i}`} ref={(el) => void (pathRefs.current[i] = el)} className={s.trail} />
      ))}
      {PACKETS.map((p, i) => (
        <path
          key={`p${i}`}
          ref={(el) => void (pathRefs.current[i + 3] = el)}
          className={s.packet}
          pathLength={1}
          style={{ animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}
        />
      ))}
    </svg>
  );
}

export default function HomeProblem() {
  const gridRef = useRef<HTMLDivElement>(null);
  const sentenceRef = useRef<HTMLParagraphElement>(null);

  const open = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    // Das Funktionen-Fenster scrollt selbst dorthin, öffnet die Funktion und beendet die Auto-Tour
    window.dispatchEvent(new CustomEvent(OPEN_FEATURE_EVENT, { detail: id }));
  };

  return (
    <div className="tks-page">
      <section className={s.problem} aria-labelledby="tks-problem-title">
        <h2 id="tks-problem-title" className={`tks-display ${s.problemTitle}`}>
          Kommt Ihnen
          <br />
          das bekannt vor<em>?</em>
        </h2>
        <div ref={gridRef} className={s.cards}>
          {PROBLEMS.map(({ title, link, feature, Ill }) => (
            <a key={feature} href="#funktionen" className={s.card} onClick={(e) => open(e, feature)}>
              <div className={s.panel}>
                <Ill />
              </div>
              <div className={s.cardText}>
                <span className={s.cardTitle}>{title}</span>
                <span className={s.cardLink}>{link} →</span>
              </div>
            </a>
          ))}
        </div>
        <div className={s.flowWrap}>
          <FlowLines gridRef={gridRef} targetRef={sentenceRef} />
        </div>
        <p ref={sentenceRef} className={`tks-display ${s.sentence}`}>
          Taskey bringt alles in ein{" "}
          <span className="tks-nowrap">
            Dashboard
            <Dot />
          </span>
        </p>
        <span aria-hidden="true" className={s.arrow}>
          ↓
        </span>
      </section>
    </div>
  );
}
