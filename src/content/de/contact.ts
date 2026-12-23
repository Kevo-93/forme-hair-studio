/** Texte der Seite "Kontakt". */
export const contact = {
  title: "Kontakt",
  lead: "Fragen zu Leistungen, Farbe oder einem besonderen Anlass? Schreib uns oder ruf an.",
  infoTitle: "Studio",
  hoursTitle: "Öffnungszeiten",
  socialTitle: "Folge uns",
  mapLabel: "Kartenplatzhalter",
  mapNote:
    "Hier stünde eine Karte. FORMÉ ist fiktiv, deshalb gibt es keinen echten Standort.",
  bookingHint: "Lieber direkt einen Termin?",
  bookingLink: "Termin buchen",
  form: {
    title: "Schreib uns",
    demoNote:
      "Demo: Das Formular prüft deine Eingaben, verschickt aber nichts, weil kein Server angebunden ist.",
    fields: {
      name: { label: "Name", autoComplete: "name" },
      email: { label: "E-Mail", autoComplete: "email" },
      phone: { label: "Telefon", hint: "optional", autoComplete: "tel" },
      message: { label: "Nachricht", hint: "mindestens 10 Zeichen" },
    },
    errors: {
      nameRequired: "Bitte gib deinen Namen ein.",
      emailRequired: "Bitte gib deine E-Mail-Adresse ein.",
      emailInvalid:
        "Diese E-Mail-Adresse sieht unvollständig aus, z. B. name@beispiel.de.",
      phoneInvalid:
        "Bitte nur Ziffern, Leerzeichen, + oder / verwenden, mindestens 6 Ziffern.",
      messageRequired: "Bitte schreib uns eine Nachricht.",
      messageShort: "Die Nachricht braucht mindestens 10 Zeichen.",
      messageLong: "Die Nachricht darf höchstens 1000 Zeichen lang sein.",
    },
    submit: "Nachricht prüfen",
    invalidSummary: "Bitte prüfe die markierten Felder.",
    checkedTitle: "Alles vollständig",
    checkedText:
      "Deine Angaben sind korrekt ausgefüllt. Weil dies ein Demo-Projekt ohne Server ist, wurde die Nachricht nicht verschickt.",
    reset: "Neue Nachricht",
  },
};

export type ContactContent = typeof contact;
