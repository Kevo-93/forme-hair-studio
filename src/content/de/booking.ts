import type { Audience } from "../types";

/** Texte der Buchung. Termine und Verfügbarkeiten sind erfunden. */
export const booking = {
  title: "Termin buchen",
  lead: "In sechs Schritten zu deinem Wunschtermin.",
  demoNote:
    "Demo: Die freien Zeiten sind erfunden. Am Ende wird kein echter Termin gebucht.",
  progressLabel: "Fortschritt der Buchung",
  stepOf: "Schritt {current} von {total}",
  steps: {
    audience: {
      label: "Für wen",
      title: "Für wen ist der Termin?",
    },
    service: {
      label: "Leistung",
      title: "Welche Leistung möchtest du?",
    },
    stylist: {
      label: "Stylist",
      title: "Bei wem möchtest du den Termin?",
      anyone: "Egal, wer frei ist",
      anyoneText: "Wir wählen die Person, die zu deiner Uhrzeit frei ist.",
    },
    slot: {
      label: "Termin",
      title: "Wann passt es dir?",
      dayLegend: "Tag",
      timeLegend: "Uhrzeit",
      noTimes: "An diesem Tag ist nichts mehr frei. Wähle bitte einen anderen Tag.",
      closedNote: "Sonntag und Montag haben wir geschlossen.",
    },
    contact: {
      label: "Kontakt",
      title: "Wie erreichen wir dich?",
      fields: {
        name: { label: "Name", autoComplete: "name" },
        email: { label: "E-Mail", autoComplete: "email" },
        phone: { label: "Telefon", autoComplete: "tel" },
        note: { label: "Anmerkung", hint: "optional" },
      },
      errors: {
        nameRequired: "Bitte gib deinen Namen ein.",
        emailRequired: "Bitte gib deine E-Mail-Adresse ein.",
        emailInvalid: "Diese E-Mail-Adresse sieht unvollständig aus, z. B. name@beispiel.de.",
        phoneRequired: "Bitte gib eine Telefonnummer an, falls wir den Termin verschieben müssen.",
        phoneInvalid: "Bitte nur Ziffern, Leerzeichen, + oder / verwenden, mindestens 6 Ziffern.",
      },
    },
    review: {
      label: "Übersicht",
      title: "Passt alles?",
      edit: "Ändern",
      confirm: "Termin anfragen (Demo)",
    },
  },
  audiences: {
    women: { label: "Damen", text: "Schnitte, Farbe und Styling für Frauen" },
    men: { label: "Herren", text: "Schnitte, Fades, Bart und Farbe für Männer" },
  } satisfies Record<Audience, { label: string; text: string }>,
  summary: {
    title: "Deine Auswahl",
    empty: "Noch nichts ausgewählt.",
    audience: "Für",
    service: "Leistung",
    stylist: "Stylist",
    date: "Termin",
    contact: "Kontakt",
    note: "Anmerkung",
    price: "Preis",
    priceFrom: "ab",
    duration: "Dauer",
    minutes: "Min.",
    clock: "Uhr",
  },
  navigation: {
    back: "Zurück",
    next: "Weiter",
  },
  done: {
    title: "Anfrage geprüft",
    text: "So sähe deine Terminanfrage aus. Weil dies ein Demo-Projekt ist, wurde kein Termin gebucht und keine Nachricht verschickt.",
    again: "Neue Buchung starten",
  },
};

export type BookingContent = typeof booking;
