/** Gemeinsame Prüfregeln für Formulare (Kontakt und Buchung). */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARACTERS = /^[\d\s+/()-]+$/;
const MIN_PHONE_DIGITS = 6;

export function isEmail(value: string) {
  return EMAIL.test(value.trim());
}

/** Ziffern, Leerzeichen, + / ( ) - und mindestens sechs Ziffern. */
export function isPhone(value: string) {
  const phone = value.trim();
  const digits = phone.replace(/\D/g, "").length;
  return PHONE_CHARACTERS.test(phone) && digits >= MIN_PHONE_DIGITS;
}
