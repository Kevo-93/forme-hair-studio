"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { DURATION, GSAP_EASE, MEDIA } from "@/lib/motion";

type TextRevealProps = { children: ReactNode; className?: string };

/**
 * Umhüllt genau eine Überschrift und schiebt sie Zeile für Zeile hoch.
 * SplitText teilt nach dem Laden der Schrift und bei neuer Breite neu auf
 * und hinterlegt den vollständigen Text für Screenreader.
 */
export function TextReveal({ children, className }: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MEDIA.motionOk, () => {
        const heading = ref.current?.firstElementChild;
        if (!heading) return;

        const split = SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: DURATION.slow,
              stagger: 0.12,
              ease: GSAP_EASE,
              // Maske danach entfernen, sonst schneidet sie Umlautpunkte an.
              onComplete: () => self.revert(),
              scrollTrigger: {
                trigger: ref.current,
                start: "top 85%",
                once: true,
              },
            }),
        });

        return () => split.revert();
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
