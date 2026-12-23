"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import type { WorkPageContent } from "@/content/de/work-page";
import { DURATION, EASE } from "@/lib/motion";

export type LightboxPhoto = {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
};

type LightboxProps = {
  photos: LightboxPhoto[];
  /** Geöffnetes Foto, null = geschlossen. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
  text: WorkPageContent["lightbox"];
};

const SWIPE_DISTANCE = 50;

/**
 * Vollbildansicht auf Basis von <dialog>: Fokusfalle, Escape-Taste und
 * Rückkehr des Fokus zum geklickten Foto übernimmt der Browser.
 * Blättern mit Pfeiltasten, Buttons oder Wischen.
 */
export function Lightbox({ photos, index, onIndexChange, text }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const isOpen = index !== null;
  const photo = isOpen ? photos[index] : null;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (isOpen && !element.open) element.showModal();
    if (!isOpen && element.open) element.close();
  }, [isOpen]);

  function step(direction: 1 | -1) {
    if (index === null) return;
    onIndexChange((index + direction + photos.length) % photos.length);
  }

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (swipeStart.current === null || event.pointerType === "mouse") return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) step(distance < 0 ? 1 : -1);
  }

  return (
    <dialog
      ref={dialog}
      aria-label={text.label}
      data-lenis-prevent
      onClose={() => onIndexChange(null)}
      onKeyDown={handleKey}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-white backdrop:bg-ink"
    >
      {photo && (
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-end px-gutter">
            <button
              type="button"
              onClick={() => onIndexChange(null)}
              aria-label={text.close}
              className="-mr-2.5 grid size-11 place-items-center focus-visible:outline-white"
            >
              <X aria-hidden="true" strokeWidth={1.5} />
            </button>
          </div>

          <div
            className="relative min-h-0 flex-1 touch-pan-y"
            onPointerDown={(event) => (swipeStart.current = event.clientX)}
            onPointerUp={handlePointerUp}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={photo.id}
                className="absolute inset-0 mx-gutter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION.fast, ease: EASE }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-6 px-gutter py-5">
            <p aria-live="polite">
              <span className="block font-display text-xl">{photo.title}</span>
              <span className="text-sm text-white/70">
                {photo.category}, {(index ?? 0) + 1} {text.of} {photos.length}
              </span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={text.previous}
                className="grid size-11 place-items-center border border-white/30 transition-colors hover:border-white focus-visible:outline-white"
              >
                <ChevronLeft aria-hidden="true" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={text.next}
                className="grid size-11 place-items-center border border-white/30 transition-colors hover:border-white focus-visible:outline-white"
              >
                <ChevronRight aria-hidden="true" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
