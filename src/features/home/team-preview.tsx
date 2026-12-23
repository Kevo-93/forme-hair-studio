import Image from "next/image";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getHome, getTeam } from "@/content";
import { getImageSrc } from "@/content/images";
import { cn } from "@/lib/cn";
import { getRoute, type Locale } from "@/lib/routes";

/** Versetzte Spalten statt einer gleichmäßigen Kartenreihe. */
const OFFSETS = ["", "lg:mt-32", "lg:mt-14"];

type TeamPreviewProps = {
  locale: Locale;
  /** Auf "Über uns" selbst ergibt der Link dorthin keinen Sinn. */
  showLink?: boolean;
};

export function TeamPreview({ locale, showLink = true }: TeamPreviewProps) {
  const { team: text } = getHome(locale);
  const team = getTeam(locale);

  return (
    <section className="bg-mist py-section">
      <Container>
        <div className="grid-editorial gap-y-6">
          <TextReveal className="col-span-4 lg:col-span-5">
            <Heading>{text.title}</Heading>
          </TextReveal>
          <Reveal className="col-span-4 lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-lead">{text.lead}</p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {team.map((person, index) => (
            <li
              key={person.id}
              className={cn("group", OFFSETS[index % OFFSETS.length])}
            >
              <ImageReveal className="aspect-3/4 bg-white">
                <Image
                  src={getImageSrc(person.image)}
                  alt={person.imageAlt}
                  fill
                  sizes="(width >= 64rem) 30vw, (width >= 40rem) 45vw, 100vw"
                  className="object-cover object-[50%_30%] grayscale transition-[filter] duration-700 ease-cut group-hover:grayscale-0 motion-reduce:transition-none"
                />
              </ImageReveal>
              <h3 className="mt-6 font-display text-heading">{person.name}</h3>
              <p className="mt-1 text-sm text-ink/70">{person.role}</p>
              <p className="mt-4 max-w-prose">{person.bio}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">{text.demoNote}</p>
          {showLink && (
            <ButtonLink href={getRoute(locale, "about")} variant="text">
              {text.link}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
