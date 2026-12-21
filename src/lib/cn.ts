/** Verbindet CSS-Klassen und lässt leere Werte weg. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
