import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { Heading } from "@/components/ui/heading";
import type { ServicesPageContent } from "@/content/de/services-page";
import type { Service, ServiceCategory } from "@/content/types";
import { formatPrice } from "@/lib/format";
import type { Locale } from "@/lib/routes";

type ServiceMenuProps = {
  locale: Locale;
  category: ServiceCategory;
  services: Service[];
  text: ServicesPageContent;
};

/** Ein Bereich der Preisliste, gesetzt wie eine Karte im Magazin. */
export function ServiceMenu({ locale, category, services, text }: ServiceMenuProps) {
  const { title, intro } = text.categories[category];
  const headingId = `${category}-titel`;

  return (
    <section
      id={category}
      aria-labelledby={headingId}
      className="scroll-mt-24 pb-section"
    >
      <TextReveal>
        <Heading className="max-lg:text-[clamp(2.5rem,11vw,4rem)]">
          <span id={headingId}>{title}</span>
        </Heading>
      </TextReveal>
      <p className="mt-6 max-w-prose text-lead">{intro}</p>

      <Reveal>
        <ul className="mt-10 border-b border-ink/15">
          {services.map((service) => (
            <li
              key={service.id}
              id={service.id}
              className="grid scroll-mt-28 grid-cols-[1fr_auto] gap-x-6 gap-y-2 border-t border-ink/15 py-6"
            >
              <h3 className="font-display text-2xl leading-tight">
                {service.name}
              </h3>
              <p className="row-span-2 whitespace-nowrap text-right">
                {text.priceFrom} {formatPrice(locale, service.priceFrom)}
                <span className="sr-only">,</span>
                <span className="block text-sm text-ink/70">
                  {service.durationMinutes} {text.duration}
                </span>
              </p>
              <p className="max-w-prose">{service.summary}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
