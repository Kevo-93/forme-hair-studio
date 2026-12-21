import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const SIZES = {
  hero: "text-hero uppercase",
  title: "text-title uppercase",
  heading: "text-heading",
} as const;

type HeadingProps = {
  /** Rang im Dokument (wichtig für SEO und Screenreader). */
  as?: "h1" | "h2" | "h3";
  /** Aussehen, unabhängig vom Rang. */
  size?: keyof typeof SIZES;
  children: ReactNode;
  className?: string;
};

export function Heading({
  as: Tag = "h2",
  size = "title",
  children,
  className,
}: HeadingProps) {
  return (
    <Tag className={cn("font-display", SIZES[size], className)}>{children}</Tag>
  );
}
