import type { Locale } from "@/lib/routes";
import { about as aboutDe, type AboutContent } from "./de/about";
import { booking as bookingDe, type BookingContent } from "./de/booking";
import { common as commonDe, type CommonContent } from "./de/common";
import { contact as contactDe, type ContactContent } from "./de/contact";
import { home as homeDe, type HomeContent } from "./de/home";
import { services as servicesDe } from "./de/services";
import {
  servicesPage as servicesPageDe,
  type ServicesPageContent,
} from "./de/services-page";
import { team as teamDe } from "./de/team";
import { work as workDe } from "./de/work";
import { workPage as workPageDe, type WorkPageContent } from "./de/work-page";
import type { FeaturedService, Service, Stylist, WorkItem } from "./types";

const COMMON: Record<Locale, CommonContent> = { de: commonDe };
const HOME: Record<Locale, HomeContent> = { de: homeDe };
const SERVICES: Record<Locale, Service[]> = { de: servicesDe };
const WORK: Record<Locale, WorkItem[]> = { de: workDe };
const TEAM: Record<Locale, Stylist[]> = { de: teamDe };
const WORK_PAGE: Record<Locale, WorkPageContent> = { de: workPageDe };
const ABOUT: Record<Locale, AboutContent> = { de: aboutDe };
const CONTACT: Record<Locale, ContactContent> = { de: contactDe };
const BOOKING: Record<Locale, BookingContent> = { de: bookingDe };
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

/** Auswahl für die Startseite. */
export function getFeaturedWork(locale: Locale) {
  return WORK[locale].filter((item) => item.featured);
}

export function getWorkPage(locale: Locale) {
  return WORK_PAGE[locale];
}

export function getTeam(locale: Locale) {
  return TEAM[locale];
}

export function getServicesPage(locale: Locale) {
  return SERVICES_PAGE[locale];
}

export function getAbout(locale: Locale) {
  return ABOUT[locale];
}

export function getContact(locale: Locale) {
  return CONTACT[locale];
}

export function getBooking(locale: Locale) {
  return BOOKING[locale];
}
