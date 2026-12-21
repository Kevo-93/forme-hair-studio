import type { Metadata } from "next";
import { getRoute, type Locale, type RouteKey } from "./routes";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (productionHost ? `https://${productionHost}` : "http://localhost:3000");

const OG_LOCALE: Record<Locale, string> = { de: "de_DE" };

type PageMetadata = {
  locale: Locale;
  route: RouteKey;
  title: string;
  description: string;
};

/** Titel, Beschreibung und Open-Graph-Daten für eine Seite. */
export function createMetadata({
  locale,
  route,
  title,
  description,
}: PageMetadata): Metadata {
  const url = getRoute(locale, route);
  const fullTitle = route === "home" ? title : `${title} | FORMÉ`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "FORMÉ Hair Studio",
      locale: OG_LOCALE[locale],
      title: fullTitle,
      description,
      url,
    },
  };
}
