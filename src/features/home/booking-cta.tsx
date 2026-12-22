import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getHome } from "@/content";
import { getRoute, type Locale } from "@/lib/routes";

/** Letzter Abschnitt vor dem Footer: eine einzige, klare Aufforderung. */
export function BookingCta({ locale }: { locale: Locale }) {
  const { cta } = getHome(locale);

  return (
    <section className="overflow-hidden py-section">
      <Container className="grid-editorial gap-y-10">
        <TextReveal className="col-span-4 lg:col-span-10">
          <Heading size="hero">{cta.title}</Heading>
        </TextReveal>

        <Reveal className="col-span-4 lg:col-span-5 lg:col-start-8">
          <p className="text-lead">{cta.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
            <Magnetic>
              <ButtonLink href={getRoute(locale, "booking")}>
                {cta.primary}
              </ButtonLink>
            </Magnetic>
            <ButtonLink href={getRoute(locale, "styleFinder")} variant="text">
              {cta.secondary}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
