import Image from "next/image";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { BookingCta } from "@/components/sections/booking-cta";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getAbout } from "@/content";
import { getImageSrc } from "@/content/images";
import { TeamPreview } from "@/features/home/team-preview";
import type { Locale } from "@/lib/routes";

export function AboutPage({ locale }: { locale: Locale }) {
  const text = getAbout(locale);

  return (
    <>
      <Container className="grid-editorial gap-y-8 pb-16 pt-40 lg:pb-20 lg:pt-48">
        <TextReveal className="col-span-4 lg:col-span-7">
          <Heading as="h1" size="hero">
            {text.title}
          </Heading>
        </TextReveal>
        <p className="col-span-4 text-lead lg:col-span-5 lg:col-start-8 lg:self-end">
          {text.lead}
        </p>
      </Container>

      {/* Das Studio läuft über die volle Breite: der erste Eindruck. */}
      <figure>
        <ImageReveal className="aspect-4/3 bg-ink md:aspect-21/9">
          <Image
            src={getImageSrc("about-salon")}
            alt={text.salonAlt}
            fill
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </ImageReveal>
        <Container>
          <figcaption className="mt-4 text-sm text-ink/70">
            {text.salonCaption}
          </figcaption>
        </Container>
      </figure>

      <section className="py-section">
        <Container className="grid-editorial gap-y-8">
          <TextReveal className="col-span-4 lg:col-span-7">
            <Heading size="title">{text.philosophy.title}</Heading>
          </TextReveal>
          <Reveal className="col-span-4 space-y-6 lg:col-span-4 lg:col-start-9 lg:self-end">
            {text.philosophy.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lead">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-ink py-section text-white">
        <Container className="grid-editorial items-center gap-y-10">
          <div className="col-span-4 lg:col-span-6">
            <ImageReveal className="aspect-4/5 lg:aspect-5/4">
              <Image
                src={getImageSrc("about-detail")}
                alt={text.story.imageAlt}
                fill
                sizes="(width >= 64rem) 50vw, 100vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
          <div className="col-span-4 lg:col-span-5 lg:col-start-8">
            <TextReveal>
              <Heading>{text.story.title}</Heading>
            </TextReveal>
            <Reveal className="mt-8 space-y-6">
              {text.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <TextReveal>
            <Heading>{text.approach.title}</Heading>
          </TextReveal>
          {/* Eine echte Reihenfolge, deshalb nummeriert. */}
          <ol className="mt-12 grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {text.approach.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.1}>
                <li className="border-t border-ink pt-6">
                  <span className="font-display text-title leading-none text-ink/25">
                    {index + 1}
                  </span>
                  <h3 className="mt-6 font-display text-2xl">{step.title}</h3>
                  <p className="mt-3 max-w-prose">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <TeamPreview locale={locale} showLink={false} />
      <BookingCta locale={locale} />
    </>
  );
}
