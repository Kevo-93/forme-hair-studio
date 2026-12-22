import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getFeaturedServices, getHome } from "@/content";
import { getImageSrc } from "@/content/images";
import { formatPrice } from "@/lib/format";
import { getRoute, type Locale } from "@/lib/routes";
import { ServiceIndex, type ServiceRow } from "./service-index";

export function ServicesPreview({ locale }: { locale: Locale }) {
  const { services: text } = getHome(locale);
  const servicesHref = getRoute(locale, "services");

  // Alles, was der Browser braucht, wird hier fertig aufbereitet.
  const rows: ServiceRow[] = getFeaturedServices(locale).map((service) => ({
    id: service.id,
    name: service.name,
    summary: service.summary,
    price: `${text.priceFrom} ${formatPrice(locale, service.priceFrom)}`,
    duration: `${service.durationMinutes} ${text.duration}`,
    href: `${servicesHref}#${service.id}`,
    imageSrc: getImageSrc(service.feature.image),
    imageAlt: service.feature.imageAlt,
  }));

  return (
    <section className="py-section">
      <Container>
        <div className="grid-editorial gap-y-6">
          <TextReveal className="col-span-4 lg:col-span-6">
            <Heading>{text.title}</Heading>
          </TextReveal>
          <Reveal className="col-span-4 lg:col-span-4 lg:col-start-8 lg:self-end">
            <p className="text-lead">{text.lead}</p>
          </Reveal>
        </div>

        <ServiceIndex rows={rows} />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">{text.demoNote}</p>
          <ButtonLink href={servicesHref} variant="text">
            {text.link}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
