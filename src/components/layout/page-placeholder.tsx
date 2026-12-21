import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

type PagePlaceholderProps = { title: string; note: string };

/** Vorläufiger Inhalt, bis die Seite in einer späteren Phase gebaut wird. */
export function PagePlaceholder({ title, note }: PagePlaceholderProps) {
  return (
    <Container className="flex min-h-[80svh] flex-col justify-end pb-section pt-40">
      <Heading as="h1" size="hero" className="hyphens-auto">
        {title}
      </Heading>
      <p className="mt-8 max-w-prose text-lead">{note}</p>
    </Container>
  );
}
