import Image from "next/image";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getHome } from "@/content";
import { getImageSrc } from "@/content/images";
import { getRoute, type Locale } from "@/lib/routes";

export const INTRO_ID = "haltung";

export function Intro({ locale }: { locale: Locale }) {
  const { intro } = getHome(locale);

  return (
    <section id={INTRO_ID} className="scroll-mt-16 overflow-hidden py-section">
      <Container className="grid-editorial gap-y-12">
        <TextReveal className="col-span-4 lg:col-span-7">
          <Heading>{intro.title}</Heading>
        </TextReveal>

        {/* Läuft rechts bewusst bis an den Bildschirmrand. */}
        <div className="col-span-4 max-lg:-mr-gutter max-lg:ml-[18%] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:-mr-gutter lg:row-start-1">
          <ImageReveal className="aspect-4/5 bg-mist">
            <Image
              src={getImageSrc("intro")}
              alt={intro.imageAlt}
              fill
              sizes="(width >= 64rem) 45vw, 82vw"
              className="object-cover object-[60%_35%] grayscale"
            />
          </ImageReveal>
        </div>

        <Reveal className="col-span-4 lg:col-span-4 lg:col-start-3 lg:self-end">
          <p className="text-lead">{intro.lead}</p>
          <p className="mt-6">{intro.body}</p>
          <ButtonLink
            href={getRoute(locale, "about")}
            variant="text"
            className="mt-6"
          >
            {intro.link}
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
