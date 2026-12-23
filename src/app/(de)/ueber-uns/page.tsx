import { AboutPage } from "@/features/about/about-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "about",
  title: "Über uns",
  description:
    "Die Haltung, die Geschichte und das Team hinter FORMÉ: ein Studio für Schnitt, Farbe und Styling.",
});

export default function AboutRoute() {
  return <AboutPage locale="de" />;
}
