"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EASE } from "@/lib/motion";

export type ServiceRow = {
  id: string;
  name: string;
  summary: string;
  price: string;
  duration: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
};

const HIDDEN = "polygon(0% 0%, 0% 0%, -25% 100%, -25% 100%)";
const SHOWN = "polygon(0% 0%, 125% 0%, 100% 100%, -25% 100%)";

/**
 * Leistungen als Verzeichnis statt als Karten.
 * Desktop: Rechts steht ein Bildrahmen. Die Leistung unter Maus oder
 * Tastaturfokus wird mit einem schrägen Schnitt darüber freigelegt.
 * Mobil: Jede Zeile zeigt ihr eigenes Foto.
 */
export function ServiceIndex({ rows }: { rows: ServiceRow[] }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  function activate(index: number) {
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  }

  return (
    <div className="grid-editorial mt-12 lg:mt-20">
      <ul className="col-span-4 border-b border-ink/15 lg:col-span-7">
        {rows.map((row, index) => (
          <li key={row.id} className="border-t border-ink/15">
            <Link
              href={row.href}
              onPointerEnter={() => activate(index)}
              onFocus={() => activate(index)}
              data-active={index === active || undefined}
              className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 py-7 focus-visible:outline-offset-[-2px] lg:py-8"
            >
              <div className="relative col-span-2 mb-4 aspect-3/2 overflow-hidden bg-mist lg:hidden">
                <Image
                  src={row.imageSrc}
                  alt=""
                  fill
                  sizes="(width >= 40rem) 90vw, 100vw"
                  className="object-cover"
                />
              </div>

              <h3 className="relative font-display text-heading transition-transform duration-500 ease-cut motion-reduce:transition-none lg:group-data-active:translate-x-6">
                <CutMark />
                {row.name}
              </h3>
              <p className="self-baseline whitespace-nowrap text-right">
                {row.price}
                <span className="sr-only">,</span>
                <span className="block text-sm text-ink/70">{row.duration}</span>
              </p>
              <p className="col-span-2 max-w-prose transition-transform duration-500 ease-cut motion-reduce:transition-none lg:col-span-1 lg:group-data-active:translate-x-6">
                {row.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {/* Nur Schmuck: die Fotos stehen für Screenreader schon in der Liste. */}
      <div
        aria-hidden="true"
        className="col-span-5 col-start-8 max-lg:hidden"
      >
        <div className="sticky top-24 aspect-4/5 overflow-hidden bg-mist">
          {rows.map((row, index) => {
            const isActive = index === active;
            const isPrevious = index === previous;
            return (
              <motion.div
                key={row.id}
                className="absolute inset-0"
                style={{ zIndex: isActive ? 2 : isPrevious ? 1 : 0 }}
                initial={false}
                animate={{ clipPath: isActive || isPrevious ? SHOWN : HIDDEN }}
                transition={{
                  duration: isActive && !reduceMotion ? 0.8 : 0,
                  ease: EASE,
                }}
              >
                <Image
                  src={row.imageSrc}
                  alt={row.imageAlt}
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Roter Akzent vor der aktiven Leistung. */
function CutMark() {
  return (
    <svg
      viewBox="0 0 8 12"
      aria-hidden="true"
      className="absolute -left-5 top-1/2 h-4 w-3 origin-bottom-left -translate-y-1/2 scale-0 fill-cut transition-transform duration-300 ease-cut motion-reduce:transition-none max-lg:hidden lg:group-data-active:scale-100"
    >
      <path d="M0 12L5 0H8L2.5 12Z" />
    </svg>
  );
}
