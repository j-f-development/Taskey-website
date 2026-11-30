"use client";

import Link from "@/components/LocaleLink";
import type { ReactNode } from "react";

export type PillVariant = "primary" | "secondary" | "white" | "glass" | "text";

export const SIGNUP_URL = "https://signup.taskeyapp.com";
export const DASHBOARD_URL = "https://dashboard.taskeyapp.com";
export const DEMO_PATH = "/erstgespraech";

export function pillClass(variant: PillVariant = "primary", size: "md" | "sm" = "md") {
  return `tks-btn tks-btn--${variant}${size === "sm" ? " tks-btn--sm" : ""}`;
}

/**
 * Pill-Button als Link. Interne Pfade bekommen automatisch das Sprach-Präfix,
 * externe Links öffnen in neuem Tab.
 */
export default function Pill({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  onClick,
}: {
  href: string;
  variant?: PillVariant;
  size?: "md" | "sm";
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const external = /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      className={`${pillClass(variant, size)} ${className}`.trim()}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}
