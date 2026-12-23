import { ContactPage } from "@/features/contact/contact-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "contact",
  title: "Kontakt",
  description:
    "Adresse, Öffnungszeiten und Kontaktformular von FORMÉ Hair Studio.",
});

export default function ContactRoute() {
  return <ContactPage locale="de" />;
}
