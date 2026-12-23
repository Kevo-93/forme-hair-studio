import { WorkPage } from "@/features/work/work-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  locale: "de",
  route: "work",
  title: "Arbeiten",
  description:
    "Galerie mit Haarschnitten, Farben und Stylings von FORMÉ, filterbar nach Damen, Herren, Farbe, Schnitt und Styling.",
});

export default function WorkRoute() {
  return <WorkPage locale="de" />;
}
