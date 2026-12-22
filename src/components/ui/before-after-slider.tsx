"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

type Picture = { src: string; alt: string };

type BeforeAfterSliderProps = {
  before: Picture;
  after: Picture;
  labels: { before: string; after: string; slider: string };
  className?: string;
};

/** Neigung der Trennlinie in Prozent der Breite, passend zum Logo-Akzent. */
const SLANT = 4;
const SPRING = { stiffness: 380, damping: 40, mass: 0.6 };

/**
 * Vergleichsregler. Ziehen mit Maus oder Finger, auf Mobilgeräten bleibt
 * senkrechtes Scrollen möglich. Für Tastatur und Screenreader steckt ein
 * echtes <input type="range"> dahinter.
 */
export function BeforeAfterSlider({
  before,
  after,
  labels,
  className,
}: BeforeAfterSliderProps) {
  const frame = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(50);
  const [dragging, setDragging] = useState(false);

  // Die Feder lässt die Linie weich folgen.
  const position = useSpring(50, SPRING);
  const clipPath = useTransform(
    position,
    (v) => `polygon(0% 0%, ${v + SLANT}% 0%, ${v - SLANT}% 100%, 0% 100%)`,
  );
  const top = useTransform(position, (v) => v + SLANT);
  const bottom = useTransform(position, (v) => v - SLANT);
  const knobLeft = useTransform(position, (v) => `${v}%`);

  function update(next: number) {
    const clamped = Math.min(100, Math.max(0, next));
    setValue(clamped);
    position.set(clamped);
  }

  function fromPointer(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    update(((event.clientX - box.left) / box.width) * 100);
  }

  return (
    <div className={className}>
      <div
        ref={frame}
        className={cn(
          "relative aspect-4/5 touch-pan-y select-none overflow-hidden bg-ink sm:aspect-16/10",
          dragging ? "cursor-grabbing" : "cursor-ew-resize",
        )}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
          fromPointer(event);
        }}
        onPointerMove={(event) => dragging && fromPointer(event)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <Image
          src={after.src}
          alt={after.alt}
          fill
          draggable={false}
          sizes="(width >= 64rem) 66vw, 100vw"
          className="object-cover object-[50%_40%]"
        />
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <Image
            src={before.src}
            alt={before.alt}
            fill
            draggable={false}
            sizes="(width >= 64rem) 66vw, 100vw"
            className="object-cover object-[50%_40%]"
          />
        </motion.div>

        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <motion.line
            x1={top}
            y1={0}
            x2={bottom}
            y2={100}
            stroke="white"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <span className="pointer-events-none absolute left-4 top-4 bg-ink/70 px-3 py-1.5 text-sm text-white">
          {labels.before}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 bg-ink/70 px-3 py-1.5 text-sm text-white">
          {labels.after}
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(value)}
          aria-label={labels.slider}
          aria-valuetext={`${Math.round(value)} % ${labels.before}`}
          onChange={(event) => update(Number(event.target.value))}
          className="peer absolute inset-0 size-full cursor-[inherit] opacity-0"
          // Der Rahmen übernimmt Maus und Finger, das Feld nur die Tastatur.
          style={{ pointerEvents: "none" }}
        />

        <motion.span
          aria-hidden="true"
          style={{ left: knobLeft }}
          className="pointer-events-none absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center bg-cut text-white outline-offset-4 peer-focus-visible:outline-2 peer-focus-visible:outline-white"
        >
          <ChevronsLeftRight aria-hidden="true" strokeWidth={1.5} />
        </motion.span>
      </div>
    </div>
  );
}
