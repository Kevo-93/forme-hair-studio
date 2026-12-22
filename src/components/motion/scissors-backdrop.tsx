"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/lib/motion";

/**
 * Lage, Größe, Grunddrehung und Tempo jeder Schere.
 * Mobil nur zwei, an den Rändern, damit sie den Text nicht kreuzen.
 */
const SCISSORS = [
  {
    place: "left-[58%] top-[3%] w-[min(34rem,60vw)] max-lg:hidden",
    turn: -28,
    drift: -180,
    snips: 7,
  },
  {
    place: "-left-[8%] top-[36%] w-[min(28rem,55vw)] max-lg:-left-[32%]",
    turn: 152,
    drift: -320,
    snips: 5,
  },
  {
    place: "left-[64%] top-[70%] w-[min(24rem,50vw)] max-lg:left-[72%]",
    turn: 18,
    drift: -120,
    snips: 6,
  },
] as const;

const OPEN_ANGLE = 15;

/**
 * Feine Scheren im Hintergrund. Beim Scrollen schweben sie unterschiedlich
 * schnell nach oben und schneiden dabei auf und zu.
 * Reine Dekoration: für Screenreader unsichtbar, ohne Mausereignisse.
 * Bei "Bewegung reduzieren" stehen sie still.
 */
export function ScissorsBackdrop({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MEDIA.motionOk, () => {
        gsap.utils
          .toArray<HTMLElement>("[data-scissors]")
          .forEach((element, index) => {
            const { drift, snips } = SCISSORS[index];
            const upper = element.querySelector("[data-blade=upper]");
            const lower = element.querySelector("[data-blade=lower]");
            const trigger = {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            };

            // Schweben: jede Schere in ihrem eigenen Tempo.
            gsap.fromTo(
              element,
              { y: 0, rotation: 0 },
              {
                y: drift,
                rotation: index % 2 ? -12 : 10,
                ease: "none",
                scrollTrigger: trigger,
              },
            );

            // Schneiden: Klingen öffnen und schließen sich im Takt des Scrollens.
            const cut = gsap.timeline({ scrollTrigger: trigger });
            for (let i = 0; i < snips; i += 1) {
              cut
                .to(upper, {
                  rotation: -OPEN_ANGLE,
                  svgOrigin: "0 0",
                  duration: 0.6,
                  ease: "sine.inOut",
                })
                .to(
                  lower,
                  {
                    rotation: OPEN_ANGLE,
                    svgOrigin: "0 0",
                    duration: 0.6,
                    ease: "sine.inOut",
                  },
                  "<",
                )
                .to(upper, {
                  rotation: 0,
                  svgOrigin: "0 0",
                  duration: 0.4,
                  ease: "power2.in",
                })
                .to(
                  lower,
                  {
                    rotation: 0,
                    svgOrigin: "0 0",
                    duration: 0.4,
                    ease: "power2.in",
                  },
                  "<",
                );
            }
          });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {SCISSORS.map(({ place, turn }, index) => (
        <div key={index} data-scissors className={cn("absolute", place)}>
          <div style={{ rotate: `${turn}deg` }}>
            <ScissorsDrawing />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Eigene Linienzeichnung: zwei Klingen, die sich um die Schraube drehen. */
function ScissorsDrawing() {
  return (
    <svg
      viewBox="-150 -90 400 180"
      className="h-auto w-full overflow-visible text-ink/20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
    >
      <g data-blade="upper">
        <Blade />
      </g>
      <g data-blade="lower" transform="scale(1 -1)">
        <Blade />
      </g>
      <circle r={5} className="fill-cut" stroke="none" />
    </svg>
  );
}

function Blade() {
  return (
    <g vectorEffect="non-scaling-stroke">
      {/* Klinge: von der Schraube zur Spitze. */}
      <path
        d="M-12 3 C40 -6 150 -16 236 -14 C160 0 60 9 4 14 Z"
        vectorEffect="non-scaling-stroke"
      />
      {/* Schaft und Griffauge. */}
      <path
        d="M-6 12 C-30 20 -52 26 -66 30"
        vectorEffect="non-scaling-stroke"
      />
      <ellipse
        cx={-100}
        cy={40}
        rx={36}
        ry={22}
        transform="rotate(-18 -100 40)"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}
