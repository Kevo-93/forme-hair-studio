/** Texte der Seite "Über uns". Die Geschichte ist erfunden. */
export const about = {
  title: "Über uns",
  lead: "FORMÉ ist ein Studio für Schnitt, Farbe und Styling. Klein genug, dass wir uns Zeit nehmen. Präzise genug, dass man es sieht.",
  salonAlt:
    "Salon mit schwarzen Lederstühlen, Marmorboden und Leuchtrahmen an der Decke",
  salonCaption: "Unser Studio: sechs Plätze, zwei Waschbecken, viel Licht.",
  philosophy: {
    title: "Wir schneiden für deinen Alltag, nicht für das Foto.",
    paragraphs: [
      "Ein Schnitt muss am dritten Morgen genauso funktionieren wie direkt nach dem Termin. Deshalb fragen wir, wie du dein Haar trägst, wie viel Zeit du hast und was dich bisher gestört hat.",
      "Trends kennen wir gut. Wir setzen sie aber nur ein, wenn sie zu dir passen. Am Ende sollst du dich im Spiegel wiedererkennen, nur klarer.",
    ],
  },
  story: {
    title: "Wie FORMÉ entstand",
    paragraphs: [
      "Mira Kessler hat zwölf Jahre in großen Salons gearbeitet, oft mit zwanzig Minuten pro Kundin. 2019 wollte sie es anders machen und eröffnete FORMÉ in einer ehemaligen Druckerei.",
      "Der Name verbindet die Form, um die es bei jedem Schnitt geht, mit dem Akzent auf dem E. Er steht für den einen präzisen Schnitt, der aus einer Frisur deine Frisur macht.",
    ],
    imageAlt:
      "Schwarz-Weiß-Nahaufnahme: Hand mit Schere und Kamm schneidet eine gerade Linie",
  },
  approach: {
    title: "So arbeiten wir",
    steps: [
      {
        title: "Zuhören",
        text: "Wir sprechen über deinen Alltag, deine Wünsche und das, was du nicht mehr willst.",
      },
      {
        title: "Verstehen",
        text: "Wir schauen uns Haarstruktur, Wirbel und Gesichtsform an, bevor wir etwas vorschlagen.",
      },
      {
        title: "Schneiden",
        text: "Präzise und ohne Eile. Bei Farbe testen wir vorher, wie dein Haar reagiert.",
      },
      {
        title: "Mitgeben",
        text: "Du gehst mit einem Plan nach Hause: wie du stylst, was du brauchst, wann du wiederkommst.",
      },
    ],
  },
};

export type AboutContent = typeof about;
