import type { Locale } from "@/lib/routes";
import { common as commonDe, type CommonContent } from "./de/common";
import { home as homeDe, type HomeContent } from "./de/home";

const COMMON: Record<Locale, CommonContent> = { de: commonDe };
const HOME: Record<Locale, HomeContent> = { de: homeDe };

export function getCommon(locale: Locale) {
  return COMMON[locale];
}

export function getHome(locale: Locale) {
  return HOME[locale];
}
