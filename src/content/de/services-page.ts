import type { ServiceCategory } from "../types";

/** Texte der Seite "Leistungen". */
export const servicesPage = {
  title: "Leistungen",
  lead: "Schnitt, Farbe und Styling für Frauen und Männer. Jeder Termin beginnt mit einem Gespräch, damit wir wissen, was du wirklich willst.",
  demoNote:
    "Demo-Projekt: Alle Preise und Dauern sind erfundene Beispielwerte.",
  navLabel: "Bereiche",
  priceFrom: "ab",
  duration: "Min.",
  categories: {
    women: {
      title: "Damen",
      intro: "Schnitte, die zu deinem Gesicht, deinem Haar und deinem Morgen passen.",
    },
    men: {
      title: "Herren",
      intro: "Vom klassischen Schnitt bis zum Skin Fade, mit Zeit für die Details.",
    },
    color: {
      title: "Farbe und Pflege",
      intro: "Wir mischen jede Farbe selbst und denken an das Herauswachsen.",
    },
    styling: {
      title: "Styling",
      intro: "Für den Alltag, den Abend und den großen Tag.",
    },
  } satisfies Record<ServiceCategory, { title: string; intro: string }>,
  notes: {
    title: "Gut zu wissen",
    items: [
      "Die Preise gelten ab und richten sich nach Haarlänge und Aufwand.",
      "Bei Farbe machen wir vorab einen Hauttest, wenn du sie zum ersten Mal bei uns bekommst.",
      "Kannst du nicht kommen, sag bitte bis 24 Stunden vorher ab.",
    ],
  },
};

export type ServicesPageContent = typeof servicesPage;
