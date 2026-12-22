import type { WorkItem } from "../types";

/** Auswahl für die Startseite. Die Seite "Arbeiten" erweitert sie später. */
export const work: WorkItem[] = [
  {
    id: "bob",
    title: "Weicher Bob",
    category: "women",
    image: "work-bob",
    imageAlt: "Frau im Profil mit glattem, schulterlangem Bob vor dunklem Hintergrund",
  },
  {
    id: "crop",
    title: "Textured Crop mit Fade",
    category: "men",
    image: "work-crop",
    imageAlt: "Junger Mann mit lockigem Deckhaar und kurz rasierten Seiten",
  },
  {
    id: "wellen",
    title: "Wellen mit Balayage",
    category: "color",
    image: "work-waves",
    imageAlt: "Lächelnde Frau im Salonstuhl mit welligem, hellbraunem Haar",
  },
  {
    id: "straehnen",
    title: "Strähnen in Arbeit",
    category: "color",
    image: "work-foil",
    imageAlt: "Schwarz-Weiß-Aufnahme: Farbe wird Strähne für Strähne aufgetragen",
  },
  {
    id: "locken",
    title: "Definierte Locken",
    category: "styling",
    image: "work-curls",
    imageAlt: "Frau mit geschlossenen Augen und langen, blauschwarzen Locken",
  },
];
