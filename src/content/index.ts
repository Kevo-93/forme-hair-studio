import type { Locale } from "@/lib/routes";
import { common as commonDe, type CommonContent } from "./de/common";
import { home as homeDe, type HomeContent } from "./de/home";
import { services as servicesDe } from "./de/services";
import {
  servicesPage as servicesPageDe,
  type ServicesPageContent,
} from "./de/services-page";
import { team as teamDe } from "./de/team";
import { work as workDe } from "./de/work";
import type {
  FeaturedService,
  Service,
  Stylist,
  WorkItem,
} from "./types";

const COMMON: Record<Locale, CommonContent> = { de: commonDe };
const HOME: Record<Locale, HomeContent> = { de: homeDe };
const SERVICES: Record<Locale, Service[]> = { de: servicesDe };
const WORK: Record<Locale, WorkItem[]> = { de: workDe };
const TEAM: Record<Locale, Stylist[]> = { de: teamDe };
const SERVICES_PAGE: Record<Locale, ServicesPageContent> = {
  de: servicesPageDe,
};

export function getCommon(locale: Locale) {
  return COMMON[locale];
}

export function getHome(locale: Locale) {
  return HOME[locale];
}

export function getServices(locale: Locale) {
  return SERVICES[locale];
}

/** Nur die Leistungen mit Foto, für die Startseite. */
export function getFeaturedServices(locale: Locale) {
  return SERVICES[locale].filter(
    (service): service is FeaturedService => service.feature !== undefined,
  );
}

export function getWork(locale: Locale) {
  return WORK[locale];
}

export function getTeam(locale: Locale) {
  return TEAM[locale];
}

export function getServicesPage(locale: Locale) {
  return SERVICES_PAGE[locale];
}
