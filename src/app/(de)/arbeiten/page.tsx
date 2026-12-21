import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "work",
  title: "Arbeiten",
  description: "Haarschnitte, Farben und Verwandlungen aus dem FORMÉ Hair Studio.",
});

export default function WorkPage() {
  return <PagePlaceholder title="Arbeiten" note="Diese Seite entsteht in Phase 4." />;
}
