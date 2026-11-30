"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { EASE_OUT, durations } from "@/lib/motion";
import Dotted from "@/components/site/Dotted";
import Pill, { DEMO_PATH } from "@/components/site/Pill";
import { FeatureDemoBody } from "@/components/features/FeaturesInteractive";
import { FEATURE_SCREENSHOTS, type FeatureScreenshot } from "@/components/features/screenshots";
import { FEATURE_TABS } from "./featureTabs";
import s from "./FeaturesTabs.module.css";

/**
 * Features-Seite: Tab-Leiste (graue Pill, aktiver Tab als Navy-Pill, die zum neuen Tab gleitet)
 * und darunter links Text, rechts das Dashboard-Fenster mit der echten Demo.
 * Der Inhalt gleitet aus der Richtung des gewählten Tabs herein (MOTION.md, Punkt 2).
 * Höhe bleibt stabil: Fensterinhalt hat feste Höhe, die Textspalte ist so hoch wie der längste Text.
 */
export default function FeaturesTabs() {
  const [{ index, dir }, setState] = useState({ index: 0, dir: 0 });
  const reduced = useReducedMotion();
  const d = durations(reduced);
  const tab = FEATURE_TABS[index];
  const shot: FeatureScreenshot = FEATURE_SCREENSHOTS[tab.key];
  const barRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = useCallback((i: number) => {
    setState((st) => (st.index === i ? st : { index: i, dir: Math.sign(i - st.index) }));
  }, []);

  // Auf dem Handy scrollt die Tab-Leiste horizontal: aktiven Tab sichtbar halten (nur waagerecht)
  useEffect(() => {
    const bar = barRef.current;
    const el = tabRefs.current[index];
    if (!bar || !el || bar.scrollWidth <= bar.clientWidth) return;
    const left = el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2;
    bar.scrollTo({ left: Math.max(0, left), behavior: reduced ? "auto" : "smooth" });
  }, [index, reduced]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = FEATURE_TABS.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % n;
    else if (e.key === "ArrowLeft") next = (index - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const enter = (offset: number) =>
    dir === 0 ? false : { opacity: 0, x: reduced ? 0 : dir * offset };
  const transition = { duration: d.REVEAL, ease: EASE_OUT };

  return (
    <section className={s.section} aria-label="Taskey Funktionen">
      <div ref={barRef} className={s.bar} role="tablist" aria-label="Taskey Module" onKeyDown={onKey}>
        <LayoutGroup id="tks-features-tabs">
          {FEATURE_TABS.map((t, i) => {
            const on = i === index;
            return (
              <button
                key={t.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tks-ftab-${t.key}`}
                aria-selected={on}
                aria-controls="tks-fpanel"
                tabIndex={on ? 0 : -1}
                className={`${s.tab} ${on ? s.tabOn : ""}`}
                onClick={() => select(i)}
              >
                {on && (
                  <motion.span
                    layoutId="tks-features-tab-bg"
                    aria-hidden
                    className={s.tabBg}
                    transition={{ layout: transition }}
                  />
                )}
                <span className={`tks-mono ${s.num}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.name}>{t.name}</span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>

      <div id="tks-fpanel" role="tabpanel" aria-labelledby={`tks-ftab-${tab.key}`} className={s.panel}>
        <div className={s.copy}>
          {/* Platzhalter: alle Texte unsichtbar übereinander, damit die Spalte nie springt */}
          {FEATURE_TABS.map((t) => (
            <div key={t.key} className={`${s.copyInner} ${s.sizer}`} aria-hidden>
              <span className={s.eyebrow}>{t.eyebrow}</span>
              <span className={`tks-display ${s.title}`}>
                <Dotted>{t.title}</Dotted>
              </span>
              <span className={`tks-lede ${s.text}`}>{t.text}</span>
            </div>
          ))}
          <motion.div
            key={tab.key}
            className={s.copyInner}
            initial={enter(24)}
            animate={{ opacity: 1, x: 0 }}
            transition={transition}
          >
            <span className={s.eyebrow}>{tab.eyebrow}</span>
            <h2 className={`tks-display ${s.title}`}>
              <Dotted>{tab.title}</Dotted>
            </h2>
            <p className={`tks-lede ${s.text}`}>{tab.text}</p>
          </motion.div>
          <div className={s.cta}>
            <Pill href={DEMO_PATH} variant="primary" size="sm">
              Demo buchen
            </Pill>
          </div>
        </div>

        <div className={`tks-dots-navy ${s.stage}`}>
          <div className={s.window}>
            <div className={s.chrome}>
              <span className={s.light} style={{ background: "#E5484D" }} />
              <span className={s.light} style={{ background: "#F5A623" }} />
              <span className={s.light} style={{ background: "#3DBE8B" }} />
              <span className={`tks-mono ${s.url}`}>dashboard.taskeyapp.com{shot.path ?? `/${tab.url}`}</span>
              {!shot.src && <span className={s.badge}>DEMO</span>}
            </div>
            <motion.div
              key={tab.key}
              className={s.body}
              initial={enter(24)}
              animate={{ opacity: 1, x: 0 }}
              transition={transition}
            >
              <FeatureDemoBody moduleKey={tab.key} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
