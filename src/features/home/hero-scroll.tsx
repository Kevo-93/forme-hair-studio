"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/lib/motion";

type HeroScrollProps = {
  image: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Bewegung beim Verlassen des Heros: Das Foto bleibt leicht zurück,
 * während ein schräger Schnitt die untere Kante abtrennt.
 */
export function HeroScroll({ image, children, className }: HeroScrollProps) {
  const section = useRef<HTMLElement>(null);
  const imageLayer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MEDIA.motionOk, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            section.current,
            { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
            {
              // Mobil flacher, damit der Button nicht zu früh verschwindet.
              clipPath: () =>
                `polygon(0% 0%, 100% 0%, 100% 100%, 0% ${window.innerWidth < 1024 ? 92 : 72}%)`,
            },
            0,
          )
          .to(imageLayer.current, { yPercent: 14 }, 0);
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} className={className}>
      <div ref={imageLayer} className="absolute inset-0">
        {image}
      </div>
      {children}
    </section>
  );
}
