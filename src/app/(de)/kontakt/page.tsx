import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "contact",
  title: "Kontakt",
  description: "Adresse, Öffnungszeiten und Kontaktformular von FORMÉ.",
});

export default function ContactPage() {
  return <PagePlaceholder title="Kontakt" note="Diese Seite entsteht in Phase 4." />;
}
