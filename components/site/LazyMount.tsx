"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Rendert `children` erst, wenn der Platzhalter in die Nähe des Sichtbereichs kommt.
 * Zusammen mit next/dynamic werden schwere Demos so erst beim Scrollen geladen.
 * Der Platzhalter hat feste Maße (über className), damit nichts springt (CLS).
 */
export default function LazyMount({
  children,
  className,
  rootMargin = "400px 0px",
}: {
  children: ReactNode;
  className?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {show ? children : null}
    </div>
  );
}
