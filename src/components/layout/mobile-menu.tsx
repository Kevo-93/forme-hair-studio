"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import type { CommonContent } from "@/content/de/common";
import { DURATION, EASE } from "@/lib/motion";
import { getRoute, MAIN_NAV, type Locale } from "@/lib/routes";
import { Logo } from "./logo";

type MobileMenuProps = {
  locale: Locale;
  nav: CommonContent["nav"];
  text: CommonContent["header"];
};

const panel: Variants = {
  closed: { clipPath: "polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)" },
  open: {
    clipPath: "polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)",
    transition: { duration: 0.8, ease: EASE, delayChildren: 0.2, staggerChildren: 0.06 },
  },
};

const line: Variants = {
  closed: { y: "110%" },
  open: { y: "0%", transition: { duration: DURATION.base, ease: EASE } },
};

/**
 * Baut auf dem <dialog>-Element des Browsers auf. Fokusfalle, Escape-Taste
 * und gesperrter Hintergrund sind damit schon eingebaut.
 */
export function MobileMenu({ locale, nav, text }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  // Wird das Fenster breit genug für die normale Navigation: Menü schließen.
  useEffect(() => {
    const desktop = window.matchMedia("(width >= 64rem)");
    const close = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  const startClosing = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-label={text.openMenu}
        aria-haspopup="dialog"
        className="-mr-2.5 grid size-11 place-items-center lg:hidden"
      >
        <Menu aria-hidden="true" strokeWidth={1.5} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={text.menuLabel}
        data-lenis-prevent
        onCancel={(event) => {
          event.preventDefault();
          startClosing();
        }}
        onClose={startClosing}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent text-white backdrop:bg-transparent"
      >
        <AnimatePresence onExitComplete={() => dialogRef.current?.close()}>
          {open && (
            <motion.div
              key="panel"
              variants={panel}
              initial={reduceMotion ? false : "closed"}
              animate="open"
              exit="closed"
              transition={{
                duration: reduceMotion ? 0 : DURATION.base,
                ease: EASE,
              }}
              className="flex h-full flex-col overflow-y-auto bg-ink px-gutter pb-8"
            >
              <div className="flex h-header shrink-0 items-center justify-between">
                <Logo className="w-28" />
                <button
                  type="button"
                  onClick={startClosing}
                  aria-label={text.closeMenu}
                  className="-mr-2.5 grid size-11 place-items-center"
                >
                  <X aria-hidden="true" strokeWidth={1.5} />
                </button>
              </div>

              <nav aria-label={text.navLabel} className="my-auto py-8">
                <ul className="space-y-1">
                  {MAIN_NAV.map((key) => {
                    const href = getRoute(locale, key);
                    return (
                      <li key={key} className="overflow-hidden">
                        <motion.div variants={line}>
                          <Link
                            href={href}
                            onClick={startClosing}
                            aria-current={pathname === href ? "page" : undefined}
                            className="block py-1.5 font-display text-[clamp(2.25rem,12vw,4rem)] leading-tight aria-[current=page]:underline aria-[current=page]:decoration-cut aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 focus-visible:-outline-offset-2"
                          >
                            {nav[key]}
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <ButtonLink
                href={getRoute(locale, "booking")}
                onClick={startClosing}
                surface="dark"
                className="w-full shrink-0"
              >
                {nav.booking}
              </ButtonLink>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
