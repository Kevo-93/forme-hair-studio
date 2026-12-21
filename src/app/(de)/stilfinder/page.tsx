import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "styleFinder",
  title: "Stilfinder",
  description: "Finde mit wenigen Fragen die Frisur, die zu dir passt.",
});

export default function StyleFinderPage() {
  return <PagePlaceholder title="Stilfinder" note="Der Stilfinder entsteht in Phase 5." />;
}
