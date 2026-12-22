import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { getHome } from "@/content";
import { getImageSrc } from "@/content/images";
import type { Locale } from "@/lib/routes";

export function BeforeAfter({ locale }: { locale: Locale }) {
  const { transformation: text } = getHome(locale);

  return (
    <section className="bg-ink py-section text-white">
      <Container className="grid-editorial gap-y-10">
        <div className="col-span-4 lg:col-span-4">
          <TextReveal>
            <Heading>{text.title}</Heading>
          </TextReveal>
          <Reveal className="mt-8">
            <p className="text-lead">{text.text}</p>
            <p className="mt-6 text-sm text-white/75">{text.demoNote}</p>
          </Reveal>
        </div>

        <Reveal className="col-span-4 lg:col-span-8 lg:self-end">
          <BeforeAfterSlider
            before={{ src: getImageSrc("transformation-before"), alt: text.beforeAlt }}
            after={{ src: getImageSrc("transformation-after"), alt: text.afterAlt }}
            labels={{ before: text.before, after: text.after, slider: text.sliderLabel }}
          />
        </Reveal>
      </Container>
    </section>
  );
}
