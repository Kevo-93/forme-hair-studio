/**
 * Erfundene Verfügbarkeit für die Demo-Buchung. Reine Funktionen ohne React.
 * "Belegt" wird aus Stylist, Tag und Uhrzeit berechnet, also bei jedem
 * Aufruf gleich, ohne Datenbank.
 */

/** Öffnungszeiten in Minuten ab Mitternacht. 0 = Sonntag. */
const OPENING: Record<number, { open: number; close: number } | null> = {
  0: null,
  1: null,
  2: { open: 10 * 60, close: 19 * 60 },
  3: { open: 10 * 60, close: 19 * 60 },
  4: { open: 10 * 60, close: 19 * 60 },
  5: { open: 10 * 60, close: 19 * 60 },
  6: { open: 9 * 60, close: 16 * 60 },
};

const SLOT_MINUTES = 30;
const DAYS_AHEAD = 14;
/** Anteil belegter Termine, ungefähr. */
const BOOKED_SHARE = 0.35;

export type Day = { iso: string; date: Date };

/** Die nächsten Öffnungstage, ab heute. */
export function upcomingDays(today = new Date()): Day[] {
  const days: Day[] = [];
  for (let offset = 0; offset < DAYS_AHEAD; offset += 1) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    if (OPENING[date.getDay()]) days.push({ iso: toIsoDate(date), date });
  }
  return days;
}

/**
 * Freie Startzeiten (z. B. "14:30") für einen Tag. Ein Termin passt nur,
 * wenn er vor Ladenschluss endet. Heute zählen nur Zeiten in der Zukunft.
 * Ist mehr als eine Person möglich, reicht es, wenn eine davon frei ist.
 */
export function freeTimes(
  day: Day,
  durationMinutes: number,
  stylistIds: string[],
  now = new Date(),
): string[] {
  const hours = OPENING[day.date.getDay()];
  if (!hours) return [];

  const isToday = toIsoDate(now) === day.iso;
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + 60 : 0;
  const times: string[] = [];

  for (let start = hours.open; start + durationMinutes <= hours.close; start += SLOT_MINUTES) {
    if (start < earliest) continue;
    const time = toClock(start);
    if (stylistIds.some((id) => isFree(id, day.iso, time))) times.push(time);
  }
  return times;
}

/** Erste Person aus der Liste, die zur Zeit frei ist. */
export function firstFreeStylist(stylistIds: string[], dayIso: string, time: string) {
  return stylistIds.find((id) => isFree(id, dayIso, time));
}

function isFree(stylistId: string, dayIso: string, time: string) {
  return hash(`${stylistId}|${dayIso}|${time}`) % 100 >= BOOKED_SHARE * 100;
}

/** Kleine, stabile Prüfsumme (FNV-1a). Gleiche Eingabe, gleiches Ergebnis. */
function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function toIsoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function toClock(minutes: number) {
  const h = String(Math.floor(minutes / 60)).padStart(2, "0");
  const m = String(minutes % 60).padStart(2, "0");
  return `${h}:${m}`;
}
