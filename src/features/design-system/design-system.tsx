import type { ReactNode } from "react";
import { Logo } from "@/components/layout/logo";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/cn";

const COLORS = [
  { name: "white", hex: "#FFFFFF", use: "Hauptfläche", tone: "bg-white" },
  { name: "ink", hex: "#303030", use: "Text, dunkle Flächen", tone: "bg-ink text-white" },
  { name: "mist", hex: "#F3F3F3", use: "Ruhige Flächen", tone: "bg-mist" },
  { name: "cut", hex: "#C62828", use: "Ein roter Punkt pro Bildschirm", tone: "bg-cut text-white" },
];

/** Interne Seite: zeigt jeden Baustein einmal, zum Prüfen und Nachschlagen. */
export function DesignSystem() {
  return (
    <>
      <Container className="pb-section pt-40">
        <Heading as="h1" size="hero">
          Design&shy;system
        </Heading>
        <p className="mt-8 max-w-prose text-lead">
          Alle Bausteine von FORMÉ auf einer Seite. Sie ist nur für dich
          gedacht und nirgends verlinkt.
        </p>
      </Container>

      <Section title="Farben">
        <ul className="grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {COLORS.map(({ name, hex, use, tone }) => (
            <li key={name} className={cn("flex min-h-56 flex-col justify-end p-6", tone)}>
              <span className="font-display text-heading">{name}</span>
              <span>{hex}</span>
              <span>{use}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Schrift">
        <div className="space-y-12">
          <Sample label="hero">
            <Heading as="h3" size="hero">Deine Form</Heading>
          </Sample>
          <Sample label="title">
            <Heading as="h3" size="title">Mehr als ein Haarschnitt</Heading>
          </Sample>
          <Sample label="heading">
            <Heading as="h3" size="heading">Balayage und Farbe</Heading>
          </Sample>
          <Sample label="lead">
            <p className="max-w-prose text-lead">
              Wir hören zuerst zu und schneiden dann.
            </p>
          </Sample>
          <Sample label="Fließtext">
            <p className="max-w-prose">
              Instrument Sans trägt alles, was gelesen werden soll:
              Beschreibungen, Navigation und Formulare. Eine Zeile bleibt unter
              80 Zeichen, damit das Auge nicht verrutscht.
            </p>
          </Sample>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-wrap items-center gap-8 bg-mist p-8 lg:p-14">
            <Magnetic>
              <Button>Termin buchen</Button>
            </Magnetic>
            <Button variant="text">Arbeiten ansehen</Button>
            <Button disabled>Nicht verfügbar</Button>
          </div>
          <div className="flex flex-wrap items-center gap-8 bg-ink p-8 text-white lg:p-14">
            <Magnetic>
              <Button surface="dark">Termin buchen</Button>
            </Magnetic>
            <Button variant="text">Arbeiten ansehen</Button>
          </div>
        </div>
      </Section>

      <Section title="Wortmarke">
        <div className="grid lg:grid-cols-2">
          <div className="bg-mist p-10 lg:p-20">
            <Logo className="w-full" />
          </div>
          <div className="bg-ink p-10 text-white lg:p-20">
            <Logo className="w-full" />
          </div>
        </div>
      </Section>

      <Container className="py-section">
        <TextReveal>
          <Heading>Mehr als ein Haarschnitt. Deine Identität.</Heading>
        </TextReveal>
        <Reveal className="mt-10 max-w-prose text-lead">
          <p>
            Die Überschrift kommt Zeile für Zeile (TextReveal), dieser Absatz
            als Ganzes (Reveal). Beides startet erst beim Hereinscrollen.
          </p>
        </Reveal>
      </Container>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <Container className="pb-section">
        <Heading size="heading" className="mb-8">
          {title}
        </Heading>
        {children}
      </Container>
    </section>
  );
}

function Sample({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid-editorial items-baseline gap-y-2">
      <p className="col-span-4 lg:col-span-2">{label}</p>
      <div className="col-span-4 min-w-0 lg:col-span-10">{children}</div>
    </div>
  );
}
