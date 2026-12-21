import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "privacy",
  title: "Datenschutz",
  description: "Datenschutzhinweise des Portfolioprojekts FORMÉ.",
});

export default function PrivacyPage() {
  return <PagePlaceholder title="Datenschutz" note="Platzhalter. Der Text folgt, sobald feststeht, welche Dienste die Website nutzt." />;
}
