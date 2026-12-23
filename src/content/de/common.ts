import type { WorkCategory } from "../types";

/** Texte, die auf jeder Seite vorkommen. */
export const common = {
  nav: {
    home: "Start",
    services: "Leistungen",
    work: "Arbeiten",
    about: "Über uns",
    contact: "Kontakt",
    booking: "Termin buchen",
    styleFinder: "Stilfinder",
    imprint: "Impressum",
    privacy: "Datenschutz",
  },
  header: {
    homeLabel: "FORMÉ, zur Startseite",
    navLabel: "Hauptnavigation",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    menuLabel: "Menü",
    skipLink: "Zum Inhalt springen",
  },
  /** Kategorien der Arbeiten, auf Startseite und Galerie gleich benannt. */
  workCategories: {
    women: "Damen",
    men: "Herren",
    color: "Farbe",
    cut: "Schnitt",
    styling: "Styling",
  } satisfies Record<WorkCategory, string>,
  cta: {
    title: "Bereit für deinen nächsten Look?",
    text: "Wähle Leistung, Stylist und Termin in wenigen Schritten. Unsicher, was zu dir passt? Der Stilfinder hilft.",
    primary: "Termin buchen",
    secondary: "Stilfinder ausprobieren",
  },
  footer: {
    navLabel: "Seiten",
    legalLabel: "Rechtliches",
    contactTitle: "Besuch uns",
    address: ["Musterstraße 12", "12345 Musterstadt"],
    phone: "030 23125 014",
    phoneHref: "tel:+493023125014",
    email: "hallo@forme.example",
    hoursTitle: "Öffnungszeiten",
    hours: [
      { days: "Dienstag bis Freitag", time: "10 bis 19 Uhr" },
      { days: "Samstag", time: "9 bis 16 Uhr" },
      { days: "Sonntag und Montag", time: "geschlossen" },
    ],
    instagram: "Instagram",
    instagramHref: "https://www.instagram.com/",
    demoNote:
      "FORMÉ ist ein fiktiver Salon. Adresse, Kontaktdaten und Zeiten sind Platzhalter.",
  },
};

export type CommonContent = typeof common;
