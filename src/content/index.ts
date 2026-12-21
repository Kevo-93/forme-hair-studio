import type { Locale } from "@/lib/routes";
import { common as commonDe, type CommonContent } from "./de/common";

const COMMON: Record<Locale, CommonContent> = {
  de: commonDe,
};

export function getCommon(locale: Locale) {
  return COMMON[locale];
}
