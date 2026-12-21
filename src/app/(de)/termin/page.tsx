import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "booking",
  title: "Termin",
  description: "Demo der Terminbuchung bei FORMÉ. Es werden keine echten Termine vergeben.",
});

export default function BookingPage() {
  return <PagePlaceholder title="Termin" note="Diese Seite entsteht in Phase 4." />;
}
