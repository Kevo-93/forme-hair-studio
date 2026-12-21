"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

const PULL = 0.22;
const SPRING = { stiffness: 220, damping: 18, mass: 0.4 };

/** Zieht einen Haupt-Button leicht zum Mauszeiger. Bei Touch inaktiv. */
export function Magnetic({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * PULL);
    y.set((event.clientY - box.top - box.height / 2) * PULL);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      className="inline-block"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div style={{ x, y }}>{children}</motion.div>
    </div>
  );
}
