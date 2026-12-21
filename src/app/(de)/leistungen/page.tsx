import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "services",
  title: "Leistungen",
  description: "Schnitt, Farbe, Balayage und Styling für Frauen und Männer bei FORMÉ.",
});

export default function ServicesPage() {
  return <PagePlaceholder title="Leistungen" note="Diese Seite entsteht in Phase 4." />;
}
