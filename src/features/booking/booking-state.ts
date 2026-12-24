import type { Audience } from "@/content/types";
import { isEmail, isPhone } from "@/lib/validation";

/** Die Schritte in ihrer Reihenfolge. */
export const STEPS = ["audience", "service", "stylist", "slot", "contact", "review"] as const;
export type StepKey = (typeof STEPS)[number];

/** "any" = egal, wer frei ist. */
export const ANY_STYLIST = "any";

export type ContactDetails = { name: string; email: string; phone: string; note: string };
export type ContactErrorKey =
  | "nameRequired"
  | "emailRequired"
  | "emailInvalid"
  | "phoneRequired"
  | "phoneInvalid";
export type ContactErrors = Partial<Record<keyof ContactDetails, ContactErrorKey>>;

export type BookingState = {
  step: number;
  audience: Audience | null;
  serviceId: string | null;
  stylistId: string | null;
  day: string | null;
  time: string | null;
  contact: ContactDetails;
  /** Nach dem letzten Schritt: Anfrage geprüft. */
  done: boolean;
};

export const INITIAL_STATE: BookingState = {
  step: 0,
  audience: null,
  serviceId: null,
  stylistId: null,
  day: null,
  time: null,
  contact: { name: "", email: "", phone: "", note: "" },
  done: false,
};

export type BookingAction =
  | { type: "chooseAudience"; audience: Audience }
  | { type: "chooseService"; serviceId: string }
  | { type: "chooseStylist"; stylistId: string }
  | { type: "chooseDay"; day: string }
  | { type: "chooseTime"; time: string }
  | { type: "editContact"; field: keyof ContactDetails; value: string }
  | { type: "prefill"; audience: Audience; serviceId: string }
  | { type: "goTo"; step: number }
  | { type: "next" }
  | { type: "back" }
  | { type: "confirm" }
  | { type: "restart" };

/**
 * Alle Änderungen an der Buchung laufen hier durch. Wer eine frühere
 * Auswahl ändert, verwirft die davon abhängigen späteren Schritte.
 */
export function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case "chooseAudience":
      if (action.audience === state.audience) return state;
      return { ...state, audience: action.audience, serviceId: null, stylistId: null, day: null, time: null };
    case "chooseService":
      if (action.serviceId === state.serviceId) return state;
      return { ...state, serviceId: action.serviceId, stylistId: null, day: null, time: null };
    case "chooseStylist":
      if (action.stylistId === state.stylistId) return state;
      return { ...state, stylistId: action.stylistId, time: null };
    case "chooseDay":
      return { ...state, day: action.day, time: null };
    case "chooseTime":
      return { ...state, time: action.time };
    case "editContact":
      return { ...state, contact: { ...state.contact, [action.field]: action.value } };
    case "prefill":
      // Aus einer Verlinkung, z. B. /termin?leistung=balayage: weiter bei Stylist.
      return { ...INITIAL_STATE, audience: action.audience, serviceId: action.serviceId, step: 2 };
    case "goTo":
      return action.step <= state.step ? { ...state, step: action.step } : state;
    case "next":
      return isStepComplete(state, state.step)
        ? { ...state, step: Math.min(state.step + 1, STEPS.length - 1) }
        : state;
    case "back":
      return { ...state, step: Math.max(state.step - 1, 0) };
    case "confirm":
      return { ...state, done: true };
    case "restart":
      return INITIAL_STATE;
  }
}

/** Darf man von diesem Schritt weiter? */
export function isStepComplete(state: BookingState, step: number) {
  switch (STEPS[step]) {
    case "audience":
      return state.audience !== null;
    case "service":
      return state.serviceId !== null;
    case "stylist":
      return state.stylistId !== null;
    case "slot":
      return state.day !== null && state.time !== null;
    case "contact":
      return Object.keys(validateBookingContact(state.contact)).length === 0;
    case "review":
      return true;
  }
}

export function validateBookingContact(contact: ContactDetails): ContactErrors {
  const errors: ContactErrors = {};
  if (contact.name.trim().length < 2) errors.name = "nameRequired";
  if (!contact.email.trim()) errors.email = "emailRequired";
  else if (!isEmail(contact.email)) errors.email = "emailInvalid";
  if (!contact.phone.trim()) errors.phone = "phoneRequired";
  else if (!isPhone(contact.phone)) errors.phone = "phoneInvalid";
  return errors;
}
