import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "imprint",
  title: "Impressum",
  description: "Impressum des Portfolioprojekts FORMÉ.",
});

export default function ImprintPage() {
  return <PagePlaceholder title="Impressum" note="Platzhalter. Hier stehen vor der Veröffentlichung deine echten Angaben." />;
}
