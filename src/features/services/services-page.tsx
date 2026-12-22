import { ScissorsBackdrop } from "@/components/motion/scissors-backdrop";
import { BookingCta } from "@/components/sections/booking-cta";
import { TextReveal } from "@/components/motion/text-reveal";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getServices, getServicesPage } from "@/content";
import type { ServiceCategory } from "@/content/types";
import type { Locale } from "@/lib/routes";
import { CategoryNav } from "./category-nav";
import { ServiceMenu } from "./service-menu";

const ORDER: ServiceCategory[] = ["women", "men", "color", "styling"];

export function ServicesPage({ locale }: { locale: Locale }) {
  const text = getServicesPage(locale);
  const services = getServices(locale);

  const links = ORDER.map((category) => ({
    id: category,
    label: text.categories[category].title,
  }));

  return (
    <>
      <Container className="grid-editorial gap-y-8 pb-section pt-40 lg:pt-48">
        <TextReveal className="col-span-4 lg:col-span-8">
          <Heading as="h1" size="hero">
            {text.title}
          </Heading>
        </TextReveal>
        <div className="col-span-4 lg:col-span-5 lg:col-start-8">
          <p className="text-lead">{text.lead}</p>
          <p className="mt-4 text-sm text-ink/70">{text.demoNote}</p>
        </div>
      </Container>

      <div className="relative isolate">
        <ScissorsBackdrop className="-z-10" />
        <Container className="grid-editorial gap-y-10">
          <div className="col-span-4 lg:col-span-3">
            <CategoryNav label={text.navLabel} links={links} />
          </div>

          <div className="col-span-4 lg:col-span-8 lg:col-start-5">
            {ORDER.map((category) => (
              <ServiceMenu
                key={category}
                locale={locale}
                category={category}
                services={services.filter((s) => s.category === category)}
                text={text}
              />
            ))}

            <aside className="border-t border-ink pt-8">
              <h2 className="font-display text-heading">{text.notes.title}</h2>
              <ul className="mt-6 max-w-prose list-disc space-y-2 pl-5 marker:text-cut">
                {text.notes.items.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </div>

      <BookingCta locale={locale} />
    </>
  );
}
