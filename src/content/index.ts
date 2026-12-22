import type { Locale } from "@/lib/routes";
import { common as commonDe, type CommonContent } from "./de/common";
import { home as homeDe, type HomeContent } from "./de/home";
import { services as servicesDe } from "./de/services";
import { team as teamDe } from "./de/team";
import { work as workDe } from "./de/work";
import type { Service, Stylist, WorkItem } from "./types";

const COMMON: Record<Locale, CommonContent> = { de: commonDe };
const HOME: Record<Locale, HomeContent> = { de: homeDe };
const SERVICES: Record<Locale, Service[]> = { de: servicesDe };
const WORK: Record<Locale, WorkItem[]> = { de: workDe };
const TEAM: Record<Locale, Stylist[]> = { de: teamDe };

export function getCommon(locale: Locale) {
  return COMMON[locale];
}

export function getHome(locale: Locale) {
  return HOME[locale];
}

export function getServices(locale: Locale) {
  return SERVICES[locale];
}

export function getWork(locale: Locale) {
  return WORK[locale];
}

export function getTeam(locale: Locale) {
  return TEAM[locale];
}
