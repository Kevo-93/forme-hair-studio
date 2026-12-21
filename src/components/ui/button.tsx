import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "text";
type Surface = "light" | "dark";

type ButtonStyle = {
  /** primary: rote Hauptaktion. text: ruhige Nebenaktion. */
  variant?: Variant;
  /** Untergrund, auf dem der Button steht. */
  surface?: Surface;
  size?: "default" | "compact";
};

function buttonClasses(
  { variant = "primary", surface = "light", size = "default" }: ButtonStyle,
  className?: string,
) {
  return cn(
    "inline-flex min-h-11 items-center justify-center text-base font-medium leading-none transition-colors duration-300",
    "disabled:pointer-events-none disabled:opacity-50",
    variant === "primary" && [
      "cut-fill bg-cut text-white",
      size === "compact" ? "px-5 py-3" : "px-8 py-5",
      // Auf Dunkel wird die Schnittfläche weiß, sonst wäre sie unsichtbar.
      surface === "dark" &&
        "[--cut-fill:var(--color-white)] focus-visible:text-ink [@media(hover:hover)]:hover:text-ink focus-visible:outline-white",
      surface === "light" && "focus-visible:outline-ink",
    ].filter(Boolean).join(" "),
    variant === "text" &&
      "bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-[position:0_calc(100%-0.5rem)] bg-no-repeat py-3 transition-[background-size] duration-500 ease-cut hover:bg-[length:0%_1px] hover:bg-[position:100%_calc(100%-0.5rem)] motion-reduce:transition-none",
    className,
  );
}

type ButtonProps = ButtonStyle & ComponentProps<"button">;

/** Löst eine Aktion aus (z. B. Formular absenden). */
export function Button({
  variant,
  surface,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, surface, size }, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ButtonStyle & ComponentProps<typeof Link>;

/** Führt auf eine andere Seite, sieht aber aus wie ein Button. */
export function ButtonLink({
  variant,
  surface,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonClasses({ variant, surface, size }, className)}
      {...props}
    />
  );
}
