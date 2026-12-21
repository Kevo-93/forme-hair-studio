/** Texte der Startseite. */
export const home = {
  hero: {
    // Jede Zeile wird einzeln eingeblendet.
    lines: ["Dein Stil.", "Deine Form."],
    text: "Wo Kreativität auf Präzision trifft.",
    primary: "Termin buchen",
    secondary: "Arbeiten ansehen",
    scroll: "Weiter zur Einführung",
    imageAlt:
      "Schwarz-Weiß-Porträt einer Frau, deren langes Haar zur Seite weht",
  },
  intro: {
    title: "Mehr als ein Haarschnitt. Deine Identität.",
    lead: "Dein Haar erzählt etwas über dich, bevor du ein Wort sagst. Deshalb beginnt bei uns jeder Termin mit Zuhören.",
    body: "Wir schauen, wie dein Haar fällt, wie viel Zeit du morgens hast und was du wirklich tragen willst. Erst dann greifen wir zur Schere. So entsteht ein Schnitt, der auch nach sechs Wochen noch nach dir aussieht.",
    link: "Mehr über uns",
    imageAlt: "Hände mit Schere und Kamm schneiden einem Mann das kurze Haar",
  },
};

export type HomeContent = typeof home;
