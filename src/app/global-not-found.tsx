import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getRoute } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seite nicht gefunden | FORMÉ",
  description: "Diese Seite gibt es nicht.",
};

export default function GlobalNotFound() {
  return (
    <SiteShell locale="de">
      <Container className="flex min-h-[80svh] flex-col items-start justify-end pb-section pt-40">
        <Heading as="h1">Diese Seite gibt es nicht</Heading>
        <p className="mb-10 mt-6 max-w-prose text-lead">
          Vielleicht hat sich die Adresse geändert. Von der Startseite aus
          findest du alles wieder.
        </p>
        <ButtonLink href={getRoute("de", "home")}>Zur Startseite</ButtonLink>
      </Container>
    </SiteShell>
  );
}
