import { TextReveal } from "@/components/motion/text-reveal";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getBooking, getServices, getTeam } from "@/content";
import type { Locale } from "@/lib/routes";
import { BookingFlow } from "./booking-flow";

export function BookingPage({ locale }: { locale: Locale }) {
  const text = getBooking(locale);
  // Nur was der Browser braucht: keine Fotos, keine langen Texte.
  const stylists = getTeam(locale).map(({ id, name, role, categories }) => ({
    id,
    name,
    role,
    categories,
  }));

  return (
    <>
      <Container className="grid-editorial gap-y-6 pb-12 pt-40 lg:pt-48">
        <TextReveal className="col-span-4 lg:col-span-7">
          <Heading as="h1" size="title">
            {text.title}
          </Heading>
        </TextReveal>
        <div className="col-span-4 lg:col-span-5 lg:col-start-8 lg:self-end">
          <p className="text-lead">{text.lead}</p>
          <p className="mt-4 border-l-2 border-cut pl-4 text-sm">{text.demoNote}</p>
        </div>
      </Container>

      <Container className="pb-section">
        <BookingFlow
          locale={locale}
          text={text}
          services={getServices(locale)}
          stylists={stylists}
        />
      </Container>
    </>
  );
}
