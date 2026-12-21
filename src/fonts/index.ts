import localFont from "next/font/local";

/** Überschriften. Die variable Achse "opsz" steuern wir in globals.css. */
const display = localFont({
  src: "./bodoni-moda.woff2",
  variable: "--font-bodoni",
  weight: "400 900",
  display: "swap",
  fallback: ["Didot", "Georgia", "serif"],
});

/** Fließtext, Navigation, Formulare. */
const body = localFont({
  src: "./instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const fontVariables = `${display.variable} ${body.variable}`;
