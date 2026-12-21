"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { DURATION, EASE } from "@/lib/motion";

/** Standardwerte für Framer Motion. Beachtet "Bewegung reduzieren". */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: DURATION.base, ease: EASE }}
    >
      {children}
    </MotionConfig>
  );
}
