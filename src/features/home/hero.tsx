import Image from "next/image";
import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getHome } from "@/content";
import { getImageSrc } from "@/content/images";
import { getRoute, type Locale } from "@/lib/routes";
import { HeroScroll } from "./hero-scroll";
import { INTRO_ID } from "./intro";

export function Hero({ locale }: { locale: Locale }) {
  const { hero } = getHome(locale);

  return (
    <HeroScroll
      className="relative overflow-hidden bg-ink text-white"
      image={
        <>
          <Image
            src={getImageSrc("hero")}
            alt={hero.imageAlt}
            fill
            preload
            sizes="(orientation: portrait) 150vh, 100vw"
            className="animate-slow-zoom object-cover object-[64%_30%]"
          />
          {/* Dunkelt nur unten ab, damit die Schrift lesbar bleibt. */}
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 via-40% to-transparent to-75%" />
        </>
      }
    >
      <Container className="relative flex min-h-svh flex-col justify-end pb-10 pt-32 lg:pb-14">
        <Heading as="h1" size="hero">
          {hero.lines.map((line, index) => (
            // Der Innenabstand gibt Punkten und Serifen in der Maske Platz.
            <span key={line} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
              <span
                className="animate-line-up block"
                style={{ animationDelay: `${250 + index * 130}ms` }}
              >
                {line}
              </span>
            </span>
          ))}
        </Heading>

        <div
          className="animate-fade-in mt-8 flex flex-col gap-7 lg:mt-10 lg:flex-row lg:items-end lg:justify-between"
          style={{ animationDelay: "800ms" }}
        >
          <p className="text-lead">{hero.text}</p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
            <Magnetic>
              <ButtonLink href={getRoute(locale, "booking")} surface="dark">
                {hero.primary}
              </ButtonLink>
            </Magnetic>
            <ButtonLink href={getRoute(locale, "work")} variant="text">
              {hero.secondary}
            </ButtonLink>
            <a
              href={`#${INTRO_ID}`}
              aria-label={hero.scroll}
              className="grid size-14 place-items-center max-lg:hidden"
            >
              <svg
                viewBox="0 0 24 56"
                aria-hidden="true"
                className="animate-scroll-hint h-14 w-6"
              >
                <path d="M22 1L4 55" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </div>
      </Container>
    </HeroScroll>
  );
}
