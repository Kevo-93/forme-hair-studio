/**
 * Prüfregeln für das Kontaktformular. Reine Funktionen ohne React,
 * damit sie sich leicht testen und später auf dem Server wiederverwenden lassen.
 */
import { isEmail, isPhone } from "@/lib/validation";

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactMessages = {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  phoneInvalid: string;
  messageRequired: string;
  messageShort: string;
  messageLong: string;
};

export const MESSAGE_LIMITS = { min: 10, max: 1000 } as const;


export function validateContact(
  values: ContactValues,
  messages: ContactMessages,
): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = messages.nameRequired;

  if (!email) errors.email = messages.emailRequired;
  else if (!isEmail(email)) errors.email = messages.emailInvalid;

  // Telefon ist freiwillig, wird aber geprüft, sobald etwas drinsteht.
  if (phone && !isPhone(phone)) errors.phone = messages.phoneInvalid;

  if (!message) errors.message = messages.messageRequired;
  else if (message.length < MESSAGE_LIMITS.min)
    errors.message = messages.messageShort;
  else if (message.length > MESSAGE_LIMITS.max)
    errors.message = messages.messageLong;

  return errors;
}
