"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CLOSE_FACTOR, EASE_IN_OUT, EASE_OUT, durations } from "@/lib/motion";

export type FaqEntry = { q: string; a: string };

/**
 * FAQ als graue Pills: die ganze Zeile ist klickbar, die Antwort klappt mit Reveal (700 ms) auf.
 */
export default function Faq({ items }: { items: FaqEntry[] }) {
  const [open, setOpen] = useState<number | null>(null);
  // Stabile IDs aus der ersten Frage (useId wich zwischen Server und Browser ab)
  const id = `faq-${Array.from(items[0]?.q ?? "").reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36)}`;
  const reduced = useReducedMotion();
  const { REVEAL } = durations(reduced);

  return (
    <div className="tks-faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="tks-faq-item">
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                className="tks-faq-q"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{it.q}</span>
                <span aria-hidden className="tks-faq-icon">
                  +
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="a"
                  id={`${id}-${i}`}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1, transition: { duration: REVEAL, ease: EASE_OUT } }}
                  exit={{ height: 0, opacity: 0, transition: { duration: REVEAL * CLOSE_FACTOR, ease: EASE_IN_OUT } }}
                  style={{ overflow: "hidden" }}
                >
                  <p className="tks-faq-a" style={{ margin: 0 }}>
                    {it.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
