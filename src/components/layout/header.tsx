"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import type { CommonContent } from "@/content/de/common";
import { cn } from "@/lib/cn";
import { getRoute, MAIN_NAV, type Locale, type RouteKey } from "@/lib/routes";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { useScrolled } from "./use-scrolled";

/** Seiten, die oben mit einer dunklen Fläche oder einem Foto beginnen. */
const DARK_TOP: RouteKey[] = ["home"];

type HeaderProps = {
  locale: Locale;
  nav: CommonContent["nav"];
  text: CommonContent["header"];
};

export function Header({ locale, nav, text }: HeaderProps) {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const onDark =
    !scrolled && DARK_TOP.some((key) => getRoute(locale, key) === pathname);

  return (
    <header
      className={cn(
        "animate-header-in fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-cut",
        onDark ? "text-white" : "text-ink",
        scrolled ? "bg-white" : "bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[110rem] items-center justify-between gap-6 px-gutter transition-[height] duration-500 ease-cut motion-reduce:transition-none",
          scrolled ? "h-16" : "h-header",
        )}
      >
        <Link
          href={getRoute(locale, "home")}
          aria-label={text.homeLabel}
          className="py-2"
        >
          <Logo className="w-28 lg:w-32" />
        </Link>

        <div className="flex items-center gap-4 lg:gap-10">
          <nav aria-label={text.navLabel} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {MAIN_NAV.map((key) => {
                const href = getRoute(locale, key);
                const active = pathname === href;
                return (
                  <li key={key}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className="group relative block py-3"
                    >
                      {nav[key]}
                      <CutMark active={active} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ButtonLink
            href={getRoute(locale, "booking")}
            size="compact"
            surface={onDark ? "dark" : "light"}
            className="max-sm:hidden"
          >
            {nav.booking}
          </ButtonLink>

          <MobileMenu locale={locale} nav={nav} text={text} />
        </div>
      </div>
    </header>
  );
}

/** Der rote Akzent aus dem Logo: aktive Seite und Hover. */
function CutMark({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 8 12"
      aria-hidden="true"
      className={cn(
        "absolute -right-2.5 top-1.5 h-3 w-2 origin-bottom-left fill-cut transition-transform duration-300 ease-cut motion-reduce:transition-none",
        active ? "scale-100" : "scale-0 group-hover:scale-100",
      )}
    >
      <path d="M0 12L5 0H8L2.5 12Z" />
    </svg>
  );
}
