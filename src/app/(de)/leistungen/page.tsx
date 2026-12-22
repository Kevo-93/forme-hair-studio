import { ServicesPage } from "@/features/services/services-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "services",
  title: "Leistungen und Preise",
  description:
    "Damen, Herren, Farbe und Styling bei FORMÉ: alle Leistungen mit Beispielpreisen und Dauer.",
});

export default function ServicesRoute() {
  return <ServicesPage locale="de" />;
}
