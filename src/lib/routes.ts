/**
 * Sprachen der Website. Für Englisch später "en" ergänzen:
 *   export type Locale = "de" | "en";
 * TypeScript markiert dann jede Stelle, an der die Übersetzung noch fehlt.
 */
export type Locale = "de";

export type RouteKey =
  | "home"
  | "services"
  | "work"
  | "about"
  | "contact"
  | "booking"
  | "styleFinder"
  | "imprint"
  | "privacy";

const ROUTES: Record<Locale, Record<RouteKey, string>> = {
  de: {
    home: "/",
    services: "/leistungen",
    work: "/arbeiten",
    about: "/ueber-uns",
    contact: "/kontakt",
    booking: "/termin",
    styleFinder: "/stilfinder",
    imprint: "/impressum",
    privacy: "/datenschutz",
  },
};

export function getRoute(locale: Locale, key: RouteKey) {
  return ROUTES[locale][key];
}

export const MAIN_NAV: RouteKey[] = [
  "home",
  "services",
  "work",
  "about",
  "contact",
];

export const LEGAL_NAV: RouteKey[] = ["imprint", "privacy"];
