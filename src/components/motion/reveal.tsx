"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, GSAP_EASE, MEDIA } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Blendet Inhalt beim Hereinscrollen ein. Sparsam einsetzen und nur für
 * Inhalte unterhalb des ersten Bildschirms.
 * Ohne JavaScript oder mit reduzierter Bewegung ist alles direkt sichtbar.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MEDIA.motionOk, () => {
        gsap.from(ref.current, {
          autoAlpha: 0,
          y: 32,
          delay,
          duration: DURATION.slow,
          ease: GSAP_EASE,
          clearProps: "transform",
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
