"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type CategoryLink = { id: string; label: string };

type CategoryNavProps = { label: string; links: CategoryLink[] };

/**
 * Sprungnavigation zu den Bereichen. Der Bereich, der gerade gelesen wird,
 * bekommt den roten Akzent. Mobil eine Zeile, ab Desktop eine Spalte, die
 * beim Scrollen mitläuft.
 */
export function CategoryNav({ label, links }: CategoryNavProps) {
  const [active, setActive] = useState(links[0]?.id);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    // Ein Bereich gilt als aktiv, sobald er das obere Drittel erreicht.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label={label} className="lg:sticky lg:top-28">
      {/* Mobil eine waagerechte Zeile, die man notfalls seitlich wischt. */}
      <ul className="-mx-gutter flex gap-x-6 overflow-x-auto whitespace-nowrap px-gutter [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {links.map((link) => {
          const isActive = link.id === active;
          return (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className="group relative inline-block py-2 lg:py-1.5"
              >
                <svg
                  viewBox="0 0 8 12"
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-4 top-1/2 h-3 w-2 origin-bottom-left -translate-y-1/2 fill-cut transition-transform duration-300 ease-cut motion-reduce:transition-none max-lg:hidden",
                    isActive ? "scale-100" : "scale-0 group-hover:scale-100",
                  )}
                >
                  <path d="M0 12L5 0H8L2.5 12Z" />
                </svg>
                <span
                  className={cn(
                    "transition-colors duration-300",
                    isActive ? "text-ink" : "text-ink/60 group-hover:text-ink",
                  )}
                >
                  {link.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
