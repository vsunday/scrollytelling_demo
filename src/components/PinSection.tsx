"use client";

import type { ReactNode } from "react";

interface PinSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * PinSection component creates a semantic section in the scroll narrative.
 * Use for organizing content into logical scroll sections.
 */
export function PinSection({ children, className = "", id }: PinSectionProps) {
  return (
    <section id={id} className={`scroll-section ${className}`}>
      {children}
    </section>
  );
}
