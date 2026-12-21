"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DURATION, EASE } from "@/lib/motion";

/**
 * Beim Seitenwechsel gibt eine schräg geschnittene Fläche die neue Seite frei.
 * Beim ersten Aufruf passiert nichts, damit der Inhalt sofort sichtbar ist.
 */
export function PageTransition() {
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  if (!hasNavigated && pathname !== firstPath) setHasNavigated(true);
  if (!hasNavigated) return null;

  return (
    <motion.div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 bg-mist motion-reduce:hidden"
      initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
      animate={{ clipPath: "polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)" }}
      transition={{ duration: DURATION.slow, ease: EASE }}
    />
  );
}
