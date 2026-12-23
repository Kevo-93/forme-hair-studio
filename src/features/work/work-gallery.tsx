"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { WorkPageContent } from "@/content/de/work-page";
import type { WorkCategory } from "@/content/types";
import { cn } from "@/lib/cn";
import { DURATION, EASE } from "@/lib/motion";
import { Lightbox, type LightboxPhoto } from "./lightbox";

export type GalleryPhoto = LightboxPhoto & { categoryKey: WorkCategory };

type Filter = WorkCategory | "all";

type WorkGalleryProps = {
  photos: GalleryPhoto[];
  categories: Record<WorkCategory, string>;
  text: WorkPageContent;
};

/**
 * Wiederkehrendes Muster aus großen und kleinen Fotos. Es richtet sich nach
 * der Position in der gefilterten Liste, damit das Raster immer aufgeht.
 */
const SHAPES = [
  { cell: "col-span-4 lg:col-span-7", ratio: "aspect-4/3", sizes: "(width >= 64rem) 55vw, 100vw" },
  { cell: "col-span-2 lg:col-span-5", ratio: "aspect-3/4 lg:aspect-4/5", sizes: "(width >= 64rem) 40vw, 50vw" },
  { cell: "col-span-2 lg:col-span-4", ratio: "aspect-3/4", sizes: "(width >= 64rem) 32vw, 50vw" },
  { cell: "col-span-2 lg:col-span-4", ratio: "aspect-3/4", sizes: "(width >= 64rem) 32vw, 50vw" },
  { cell: "col-span-2 lg:col-span-4", ratio: "aspect-3/4", sizes: "(width >= 64rem) 32vw, 50vw" },
  { cell: "col-span-2 lg:col-span-5", ratio: "aspect-3/4 lg:aspect-4/5", sizes: "(width >= 64rem) 40vw, 50vw" },
  { cell: "col-span-4 lg:col-span-7", ratio: "aspect-4/3", sizes: "(width >= 64rem) 55vw, 100vw" },
] as const;

const grid: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
  leaving: { opacity: 0, transition: { duration: DURATION.fast } },
};

const tile: Variants = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
};

export function WorkGallery({ photos, categories, text }: WorkGalleryProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);

  const filters = useMemo(() => {
    const keys = Object.keys(categories) as WorkCategory[];
    return [
      { key: "all" as const, label: text.all, count: photos.length },
      ...keys.map((key) => ({
        key,
        label: categories[key],
        count: photos.filter((photo) => photo.categoryKey === key).length,
      })),
    ];
  }, [categories, photos, text.all]);

  const visible = useMemo(
    () =>
      photos
        .filter((photo) => filter === "all" || photo.categoryKey === filter)
        .map((photo, position) => ({ photo, shape: SHAPES[position % SHAPES.length] })),
    [photos, filter],
  );

  // Filter aus der Adresse übernehmen, z. B. /arbeiten?kategorie=farbe
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("kategorie");
    const match = (Object.keys(text.slugs) as WorkCategory[]).find(
      (key) => text.slugs[key] === slug,
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect -- einmalig beim Laden
    if (match) setFilter(match);
  }, [text.slugs]);

  function choose(next: Filter) {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("kategorie");
    else url.searchParams.set("kategorie", text.slugs[next]);
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <div
        role="group"
        aria-label={text.filterLabel}
        className="-mx-gutter flex gap-x-7 overflow-x-auto whitespace-nowrap border-b border-ink/15 px-gutter [scrollbar-width:none]"
      >
        {filters.map(({ key, label, count }) => {
          const active = key === filter;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => choose(key)}
              className={cn(
                "relative py-4 transition-colors duration-300 focus-visible:-outline-offset-2",
                active ? "text-ink" : "text-ink/60 hover:text-ink",
              )}
            >
              {label}
              <sup className="ml-1 text-xs">{count}</sup>
              {active && (
                <motion.span
                  layoutId="work-filter"
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-cut"
                  transition={{ duration: DURATION.base, ease: EASE }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Beim Filtern blendet das alte Raster aus und das neue Foto für Foto ein. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={filter}
          variants={grid}
          initial="hidden"
          animate="shown"
          exit="leaving"
          className="grid-editorial mt-10 items-start gap-y-10 lg:mt-14 lg:gap-y-14"
        >
          {visible.map(({ photo, shape }, index) => (
            <motion.li key={photo.id} variants={tile} className={shape.cell}>
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-label={`${text.openPhoto}: ${photo.title}`}
                className="group block w-full text-left"
              >
                <span className={cn("relative block overflow-hidden bg-mist", shape.ratio)}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={shape.sizes}
                    className="object-cover transition-transform duration-700 ease-cut group-hover:scale-105 motion-reduce:transition-none"
                  />
                </span>
                <span className="mt-3 flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-display text-lg lg:text-xl">{photo.title}</span>
                  <span className="text-sm text-ink/70 sm:shrink-0">{photo.category}</span>
                </span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>

      <Lightbox
        photos={visible.map(({ photo }) => photo)}
        index={open}
        onIndexChange={setOpen}
        text={text.lightbox}
      />
    </>
  );
}
