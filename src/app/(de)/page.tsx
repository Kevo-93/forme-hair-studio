import { Magnetic } from "@/components/motion/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { createMetadata } from "@/lib/metadata";
import { getRoute } from "@/lib/routes";

export const metadata = createMetadata({
  locale: "de",
  route: "home",
  title: "FORMÉ Hair Studio | Dein Stil. Deine Form.",
  description:
    "FORMÉ ist ein Hair Studio für Frauen und Männer. Schnitt, Farbe und Styling mit Kreativität und Präzision.",
});

/** Vorläufig: Das Kino-Hero mit Foto und die Sektionen folgen in Phase 3. */
export default function HomePage() {
  return (
    <section className="bg-ink text-white">
      <Container className="flex min-h-svh flex-col justify-end pb-16 pt-40">
        <Heading as="h1" size="hero">
          Dein Stil.
          <br />
          Deine Form.
        </Heading>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="text-lead">Wo Kreativität auf Präzision trifft.</p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            <Magnetic>
              <ButtonLink href={getRoute("de", "booking")} surface="dark">
                Termin buchen
              </ButtonLink>
            </Magnetic>
            <ButtonLink href={getRoute("de", "work")} variant="text">
              Arbeiten ansehen
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
