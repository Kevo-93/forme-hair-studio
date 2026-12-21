"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, GSAP_EASE, MEDIA } from "@/lib/motion";

type ImageRevealProps = { children: ReactNode; className?: string };

/**
 * Rahmen für ein Foto mit zwei Bewegungen:
 * 1. Ein schräger Schnitt gibt das Bild einmalig frei (äußere Ebene).
 * 2. Beim Scrollen wandert das Foto langsamer als die Seite (innere Ebene).
 * Zwei Ebenen, damit sich die Bewegungen nie in die Quere kommen.
 */
export function ImageReveal({ children, className }: ImageRevealProps) {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MEDIA.motionOk, () => {
        gsap.fromTo(
          frame.current,
          { clipPath: "polygon(0% 0%, 0% 0%, -35% 100%, -35% 100%)" },
          {
            clipPath: "polygon(0% 0%, 135% 0%, 100% 100%, -35% 100%)",
            duration: DURATION.slow * 1.3,
            ease: GSAP_EASE,
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: frame.current,
              start: "top 75%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          layer.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: frame.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={cn("relative overflow-hidden", className)}>
      <div ref={layer} className="absolute inset-x-0 -inset-y-[8%]">
        {children}
      </div>
    </div>
  );
}
