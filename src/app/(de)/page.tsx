import { BookingCta } from "@/components/sections/booking-cta";
import { BeforeAfter } from "@/features/home/before-after";
import { Hero } from "@/features/home/hero";
import { Intro } from "@/features/home/intro";
import { ServicesPreview } from "@/features/home/services-preview";
import { TeamPreview } from "@/features/home/team-preview";
import { WorkPreview } from "@/features/home/work-preview";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "home",
  title: "FORMÉ Hair Studio | Dein Stil. Deine Form.",
  description:
    "FORMÉ ist ein Hair Studio für Frauen und Männer. Schnitt, Farbe und Styling mit Kreativität und Präzision.",
});

export default function HomePage() {
  return (
    <>
      <Hero locale="de" />
      <Intro locale="de" />
      <ServicesPreview locale="de" />
      <BeforeAfter locale="de" />
      <WorkPreview locale="de" />
      <TeamPreview locale="de" />
      <BookingCta locale="de" />
    </>
  );
}
