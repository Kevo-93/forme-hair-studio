import type { Locale } from "./routes";

const LOCALE_TAG: Record<Locale, string> = { de: "de-DE" };

/** 58 -> "58 €" */
export function formatPrice(locale: Locale, euros: number) {
  return new Intl.NumberFormat(LOCALE_TAG[locale], {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(euros);
}
