import type { ImageKey } from "./images";

export type ServiceCategory = "women" | "men" | "color" | "styling";

/** Eine Leistung. Wird von Startseite, Leistungsseite und Buchung genutzt. */
export type Service = {
  id: string;
  category: ServiceCategory;
  name: string;
  summary: string;
  /** Fiktiver Beispielpreis in Euro (Demo). */
  priceFrom: number;
  /** Geschätzte Dauer in Minuten (Demo). */
  durationMinutes: number;
  image: ImageKey;
  imageAlt: string;
};

export type WorkCategory = "women" | "men" | "color" | "cut" | "styling";

/** Ein Foto aus der Galerie "Arbeiten". */
export type WorkItem = {
  id: string;
  title: string;
  category: WorkCategory;
  image: ImageKey;
  imageAlt: string;
};

/** Eine fiktive Stylistin oder ein fiktiver Stylist. Auch für die Buchung. */
export type Stylist = {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Leistungsbereiche, die diese Person anbietet. */
  categories: ServiceCategory[];
  image: ImageKey;
  imageAlt: string;
};
