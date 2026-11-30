"use client";

import Link from "@/components/LocaleLink";
import type { ReactNode } from "react";
import { track, type TrackEvent } from "@/lib/track";

export { SIGNUP_URL, DASHBOARD_URL, DEMO_PATH } from "./links";

export type PillVariant = "primary" | "secondary" | "white" | "glass" | "text";

export function pillClass(variant: PillVariant = "primary", size: "md" | "sm" = "md") {
  return `tks-btn tks-btn--${variant}${size === "sm" ? " tks-btn--sm" : ""}`;
}

/**
 * Pill-Button als Link. Interne Pfade bekommen automatisch das Sprach-Präfix,
 * externe Links öffnen in neuem Tab. Mit `track` wird beim Klick ein Event
 * gesendet (nur mit Statistik-Einwilligung, siehe lib/track.ts).
 */
export default function Pill({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  onClick,
  track: trackEvent,
  newTab,
}: {
  href: string;
  variant?: PillVariant;
  size?: "md" | "sm";
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  track?: { event: TrackEvent; position: string };
  /** Externe Links öffnen standardmäßig in neuem Tab; false hält sie im selben Tab. */
  newTab?: boolean;
}) {
  const external = /^https?:\/\//.test(href);
  const blank = newTab ?? external;
  return (
    <Link
      href={href}
      className={`${pillClass(variant, size)} ${className}`.trim()}
      onClick={() => {
        if (trackEvent) track(trackEvent.event, { position: trackEvent.position });
        onClick?.();
      }}
      {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}
