import type { ImageKey } from "./images";

export type ServiceCategory = "women" | "men" | "color" | "styling";

/** Für wen eine Leistung gedacht ist (erster Schritt der Buchung). */
export type Audience = "women" | "men";

/** Eine Leistung. Wird von Startseite, Leistungsseite und Buchung genutzt. */
export type Service = {
  id: string;
  category: ServiceCategory;
  audience: Audience[];
  name: string;
  summary: string;
  /** Fiktiver Beispielpreis in Euro (Demo). */
  priceFrom: number;
  /** Geschätzte Dauer in Minuten (Demo). */
  durationMinutes: number;
  /** Nur Leistungen mit Foto erscheinen auf der Startseite. */
  feature?: { image: ImageKey; imageAlt: string };
};

/** Leistung mit Foto, wie sie die Startseite zeigt. */
export type FeaturedService = Service & {
  feature: NonNullable<Service["feature"]>;
};

export type WorkCategory = "women" | "men" | "color" | "cut" | "styling";

/** Ein Foto aus der Galerie "Arbeiten". */
export type WorkItem = {
  id: string;
  title: string;
  category: WorkCategory;
  image: ImageKey;
  imageAlt: string;
  /** Erscheint auch auf der Startseite. */
  featured?: boolean;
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
