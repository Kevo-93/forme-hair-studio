import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "about",
  title: "Über uns",
  description: "Die Haltung, das Team und die Arbeitsweise hinter FORMÉ.",
});

export default function AboutPage() {
  return <PagePlaceholder title="Über uns" note="Diese Seite entsteht in Phase 4." />;
}
