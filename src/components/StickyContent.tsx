"use client";

import type { ReactNode } from "react";

interface StickyContentProps {
  children: ReactNode;
  className?: string;
}

/**
 * StickyContent component creates content that sticks during scroll.
 * Perfect for visualizations that should remain visible while text scrolls.
 */
export function StickyContent({ children, className = "" }: StickyContentProps) {
  return (
    <div className={`sticky top-0 min-h-screen flex items-center justify-center ${className}`}>
      {children}
    </div>
  );
}
