import type { WorkCategory } from "../types";

/** Texte der Seite "Arbeiten". */
export const workPage = {
  title: "Arbeiten",
  lead: "Schnitte, Farben und Verwandlungen. Filter nach dem, was dich interessiert, und öffne jedes Foto in voller Größe.",
  demoNote: "Die Fotos stammen von Pexels und stehen beispielhaft für Arbeiten von FORMÉ.",
  filterLabel: "Nach Kategorie filtern",
  all: "Alle",
  /** Kategorie in der Adresse, z. B. /arbeiten?kategorie=farbe */
  slugs: {
    women: "damen",
    men: "herren",
    color: "farbe",
    cut: "schnitt",
    styling: "styling",
  } satisfies Record<WorkCategory, string>,
  openPhoto: "Foto vergrößern",
  lightbox: {
    label: "Foto in voller Größe",
    close: "Schließen",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    of: "von",
  },
};

export type WorkPageContent = typeof workPage;
