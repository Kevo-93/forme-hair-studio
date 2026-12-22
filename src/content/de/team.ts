import type { Stylist } from "../types";

/** Erfundene Personen. Die Fotos zeigen Models von Pexels. */
export const team: Stylist[] = [
  {
    id: "mira",
    name: "Mira Kessler",
    role: "Gründerin, kreative Schnitte",
    bio: "Mira denkt Schnitte von der Bewegung her: Wie fällt das Haar, wenn du den Kopf drehst? Kurzhaar ist ihre Leidenschaft.",
    categories: ["women", "styling"],
    image: "team-mira",
    imageAlt: "Stylistin mit platinblondem Kurzhaar und verschränkten Armen vor einem runden Spiegel",
  },
  {
    id: "lena",
    name: "Lena Brandt",
    role: "Farbe und Balayage",
    bio: "Lena mischt jede Farbe von Hand und malt Verläufe frei. Ihr Ziel: Farbe, die auch beim Herauswachsen gut aussieht.",
    categories: ["women", "color"],
    image: "team-lena",
    imageAlt: "Stylistin mit hochgestecktem Haar und Schürze, sitzend zwischen beleuchteten Spiegeln",
  },
  {
    id: "jamal",
    name: "Jamal Owusu",
    role: "Herrenschnitte und Bart",
    bio: "Jamal arbeitet mit Schere, Maschine und Messer. Präzise Fades und Bärte, die zu Gesicht und Alltag passen.",
    categories: ["men", "styling"],
    image: "team-jamal",
    imageAlt: "Barber im weißen Hemd hält einen schwarzen Umhang vor einem Barberstuhl",
  },
];
