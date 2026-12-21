import { Hero } from "@/features/home/hero";
import { Intro } from "@/features/home/intro";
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
    </>
  );
}
