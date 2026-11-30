"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT, durations } from "@/lib/motion";

/**
 * Scroll-Einblendung nach MOTION.md: einmal pro Abschnitt, 16 px Versatz, --motion-reveal.
 * Bei „Bewegung reduzieren“ nur kurzes Überblenden.
 */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const { REVEAL } = durations(reduced);
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: REVEAL, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
