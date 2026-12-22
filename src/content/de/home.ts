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
  services: {
    title: "Leistungen",
    lead: "Für Frauen und Männer, vom präzisen Schnitt bis zur großen Verwandlung.",
    priceFrom: "ab",
    duration: "Min.",
    demoNote: "Alle Preise und Dauern sind Beispielwerte dieses Demo-Projekts.",
    link: "Alle Leistungen",
  },
  transformation: {
    title: "Vorher. Nachher.",
    text: "Von Naturbraun zu leuchtendem Rosé. Zieh den Regler und sieh, was Farbe verändert.",
    before: "Vorher",
    after: "Nachher",
    sliderLabel: "Vergleich Vorher und Nachher",
    demoNote:
      "Demo: Das Vorher-Bild ist eine digital umgefärbte Version desselben Fotos.",
    beforeAlt: "Frau mit wehendem, naturbraunem Haar vor dunklem Hintergrund",
    afterAlt: "Dieselbe Frau mit wehendem, rosa gefärbtem Haar",
  },
  work: {
    title: "Arbeiten",
    lead: "Schnitte, Farben und Verwandlungen aus unserem Studio.",
    link: "Alle Arbeiten ansehen",
    categories: {
      women: "Damen",
      men: "Herren",
      color: "Farbe",
      cut: "Schnitt",
      styling: "Styling",
    },
  },
  team: {
    title: "Das Team",
    lead: "Drei Menschen, drei Handschriften. Gemeinsam haben sie den Anspruch, dass du dich nach dem Termin wiedererkennst, nur besser.",
    link: "Mehr über uns",
    demoNote: "Fiktive Personen, dargestellt von Models.",
  },
  cta: {
    title: "Bereit für deinen nächsten Look?",
    text: "Wähle Leistung, Stylist und Termin in wenigen Schritten. Unsicher, was zu dir passt? Der Stilfinder hilft.",
    primary: "Termin buchen",
    secondary: "Stilfinder ausprobieren",
  },
};

export type HomeContent = typeof home;
