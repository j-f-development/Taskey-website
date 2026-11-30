"use client";

import dynamic from "next/dynamic";
import LazyMount from "@/components/site/LazyMount";
import s from "./sections.module.css";

/* Schwere Demos: erst laden, wenn sie in die Nähe des Sichtbereichs kommen. */

const FeatureWindow = dynamic(() => import("@/components/home/feature-window/FeatureWindow"), { ssr: false });
const FloorPlan2D = dynamic(() => import("@/components/site/share/FloorPlan2D"), { ssr: false });
const StatusLegend = dynamic(() => import("@/components/site/share/FloorPlan2D").then((m) => m.StatusLegend), {
  ssr: false,
});

export function LazyFeatureWindow() {
  return (
    <LazyMount className={s.fwSlot}>
      <FeatureWindow framed />
    </LazyMount>
  );
}

export function LazyFloorPlan() {
  return (
    <LazyMount className={s.planSlot}>
      <FloorPlan2D />
      <StatusLegend />
    </LazyMount>
  );
}
