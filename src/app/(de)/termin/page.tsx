import { BookingPage } from "@/features/booking/booking-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "booking",
  title: "Termin buchen",
  description:
    "Demo der Terminbuchung bei FORMÉ: Leistung, Stylist und Uhrzeit wählen. Es werden keine echten Termine vergeben.",
});

export default function BookingRoute() {
  return <BookingPage locale="de" />;
}
