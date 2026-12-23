import type { WorkItem } from "../types";

/**
 * Alle Arbeiten für die Galerie. Einträge mit "featured" zeigt auch die
 * Startseite, in dieser Reihenfolge. Die Fotos stammen von Pexels.
 */
export const work: WorkItem[] = [
  {
    id: "bob",
    title: "Weicher Bob",
    category: "women",
    image: "work-bob",
    imageAlt: "Frau im Profil mit glattem, schulterlangem Bob vor dunklem Hintergrund",
    featured: true,
  },
  {
    id: "crop",
    title: "Textured Crop mit Fade",
    category: "men",
    image: "work-crop",
    imageAlt: "Junger Mann mit lockigem Deckhaar und kurz rasierten Seiten",
    featured: true,
  },
  {
    id: "wellen",
    title: "Wellen mit Balayage",
    category: "color",
    image: "work-waves",
    imageAlt: "Lächelnde Frau im Salonstuhl mit welligem, hellbraunem Haar",
    featured: true,
  },
  {
    id: "straehnen",
    title: "Strähnen in Arbeit",
    category: "color",
    image: "work-foil",
    imageAlt: "Schwarz-Weiß-Aufnahme: Farbe wird Strähne für Strähne aufgetragen",
    featured: true,
  },
  {
    id: "locken",
    title: "Definierte Locken",
    category: "styling",
    image: "work-curls",
    imageAlt: "Frau mit geschlossenen Augen und langen, blauschwarzen Locken",
    featured: true,
  },
  {
    id: "platin-undercut",
    title: "Platin-Undercut",
    category: "cut",
    image: "work-platinum",
    imageAlt: "Schwarz-Weiß-Profil einer Frau mit platinblondem Undercut, Blick nach oben",
  },
  {
    id: "kupfer",
    title: "Kupferrot",
    category: "color",
    image: "work-copper",
    imageAlt: "Frau mit langem, leuchtend kupferrotem Haar und zwei kleinen Knoten",
  },
  {
    id: "bart",
    title: "Buzz Cut und Bart",
    category: "men",
    image: "work-beard",
    imageAlt: "Schwarz-Weiß-Nahaufnahme eines Mannes mit sehr kurzem Haar und Bart",
  },
  {
    id: "halboffen",
    title: "Halboffene Lockenfrisur",
    category: "styling",
    image: "work-halfup",
    imageAlt: "Rückansicht einer halboffenen Frisur mit eingedrehten Locken",
  },
  {
    id: "kurzhaar",
    title: "Kurzhaarschnitt mit Volumen",
    category: "cut",
    image: "work-short",
    imageAlt: "Schwarz-Weiß-Porträt einer Frau mit kurzem, seitlich gestyltem Haar",
  },
  {
    id: "bob-straehnen",
    title: "Bob mit Strähnen",
    category: "women",
    image: "service-womens",
    imageAlt: "Frau im Profil mit kinnlangem Bob und hellen Strähnen",
  },
  {
    id: "rose",
    title: "Rosé in Bewegung",
    category: "color",
    image: "transformation-after",
    imageAlt: "Frau mit wehendem, rosa gefärbtem Haar vor dunklem Hintergrund",
  },
  {
    id: "fade",
    title: "Fade mit Volumen",
    category: "men",
    image: "service-mens",
    imageAlt: "Mann mit Fade an den Seiten und voluminösem Deckhaar",
  },
];
