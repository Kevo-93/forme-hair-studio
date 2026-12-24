"use client";

import { useId, useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MEDIA } from "@/lib/motion";

/**
 * Lage, Größe und Grunddrehung jeder Schere.
 * Mobil kleiner und halb transparent, weil dort jede Schere über Text liegt.
 */
const SCISSORS = [
  { place: "left-[60%] top-[2%] w-[58vw] lg:left-[68%] lg:w-[min(34rem,40vw)]", turn: -28, spin: -540 },
  { place: "-left-[24%] top-[34%] w-[52vw] lg:-left-[6%] lg:w-[min(28rem,34vw)]", turn: 152, spin: 720 },
  { place: "left-[62%] top-[68%] w-[52vw] lg:left-[64%] lg:w-[min(26rem,32vw)]", turn: 18, spin: -360 },
] as const;

const OPEN_ANGLE = 16;

/**
 * Goldene Scheren im Hintergrund. Erreicht man eine Schere beim Scrollen,
 * wird sie von oben hereingeworfen: Sie wirbelt, schneidet in der Luft und
 * bremst ab. Danach schwebt sie sanft weiter.
 *
 * Vier Ebenen pro Schere, damit sich keine Bewegung in die Quere kommt:
 * 0. Platzhalter      fester Ort, löst den Wurf aus
 * 1. [data-scissors]  Wurf und Schweben (GSAP)
 * 2. innerer Rahmen   feste Grunddrehung (CSS)
 * 3. [data-blade]     Klingen öffnen und schließen (GSAP)
 *
 * Bei "Bewegung reduzieren" liegen die Scheren einfach still da.
 */
export function ScissorsBackdrop({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MEDIA.motionOk, () => {
        gsap.utils.toArray<HTMLElement>("[data-scissors]").forEach((element, index) => {
          const slot = element.parentElement;
          const { spin } = SCISSORS[index];
          const blades = {
            upper: element.querySelector("[data-blade=upper]"),
            lower: element.querySelector("[data-blade=lower]"),
          };
          const snip = (angle: number, duration: number, ease: string) =>
            gsap
              .timeline()
              .to(blades.upper, { rotation: -angle, svgOrigin: "0 0", duration, ease })
              .to(blades.lower, { rotation: angle, svgOrigin: "0 0", duration, ease }, "<");

          // Wartet oberhalb des Bildschirms, bis man die Stelle erreicht.
          gsap.set(element, {
            y: () => -(window.innerHeight + element.offsetHeight),
            rotation: spin,
            autoAlpha: 0,
          });

          const fly = gsap.timeline({ paused: true });
          fly
            .to(element, { autoAlpha: 1, duration: 0.15 }, 0)
            // Fallen und Wirbeln, am Ende abbremsen wie aufgefangen.
            .to(element, { y: 0, duration: 1.7, ease: "power3.out" }, 0)
            .to(element, { rotation: 0, duration: 2, ease: "power2.out" }, 0)
            .fromTo(
              element,
              { x: index % 2 ? -90 : 90 },
              { x: 0, duration: 1.8, ease: "sine.out" },
              0,
            );
          // Dreimal schnell schneiden, während sie fliegt.
          for (let i = 0; i < 3; i += 1) {
            fly.add(snip(OPEN_ANGLE + 8, 0.14, "power2.out"), 0.15 + i * 0.36);
            fly.add(snip(0, 0.14, "power2.in"), 0.29 + i * 0.36);
          }
          fly.call(() => float(element, index, snip));

          // Auslöser ist der unbewegte Platzhalter, nicht die verschobene Schere.
          ScrollTrigger.create({
            trigger: slot,
            start: "top 95%",
            once: true,
            onEnter: () => fly.play(),
          });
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
        "pointer-events-none absolute inset-0 overflow-hidden max-lg:opacity-55",
        className,
      )}
    >
      {SCISSORS.map(({ place, turn }, index) => (
        <div key={index} className={cn("absolute", place)}>
          <div data-scissors>
            <div style={{ rotate: `${turn}deg` }}>
              <ScissorsDrawing />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Nach der Landung: langsames Schweben und ab und zu ein Schnitt. */
function float(
  element: HTMLElement,
  index: number,
  snip: (angle: number, duration: number, ease: string) => gsap.core.Timeline,
) {
  const period = 3.2 + index * 0.7;
  gsap.to(element, {
    y: "+=22",
    x: index % 2 ? "-=10" : "+=10",
    rotation: index % 2 ? -5 : 5,
    duration: period,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
  gsap
    .timeline({ repeat: -1, repeatDelay: 2.4 + index, delay: index * 0.8 })
    .add(snip(OPEN_ANGLE, 0.5, "sine.inOut"))
    .add(snip(0, 0.35, "power2.in"));
}

/** Eigene Linienzeichnung in Gold: zwei Klingen um eine rote Schraube. */
function ScissorsDrawing() {
  const gradient = `gold-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="-150 -90 400 180"
      className="h-auto w-full overflow-visible"
      fill="none"
      stroke={`url(#${gradient})`}
      strokeWidth={2.75}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        {/* Heller Glanz in der Mitte, dunklere Kanten: wirkt metallisch. */}
        <linearGradient id={gradient} x1="-150" y1="-90" x2="250" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-gold-dark)" />
          <stop offset="0.45" stopColor="var(--color-gold-light)" />
          <stop offset="1" stopColor="var(--color-gold)" />
        </linearGradient>
      </defs>
      <g data-blade="upper">
        <Blade />
      </g>
      <g data-blade="lower" transform="scale(1 -1)">
        <Blade />
      </g>
      <circle r={6} className="fill-cut" stroke="none" />
    </svg>
  );
}

function Blade() {
  return (
    <g>
      {/* Klinge: von der Schraube zur Spitze. */}
      <path d="M-12 3 C40 -6 150 -16 236 -14 C160 0 60 9 4 14 Z" vectorEffect="non-scaling-stroke" />
      {/* Schaft und Griffauge. */}
      <path d="M-6 12 C-30 20 -52 26 -66 30" vectorEffect="non-scaling-stroke" />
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
