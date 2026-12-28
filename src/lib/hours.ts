// Rekent uit of het restaurant nu open is. Wordt in de browser gebruikt
// (de pagina's zelf zijn vooraf gebouwd en kennen het tijdstip niet).

import type { DayHours } from '../data/site';

export interface Now {
  day: number; // 0 = zondag
  minutes: number; // minuten sinds middernacht
  date: string; // jjjj-mm-dd
}

/** Afwijkende dagen per datum (jjjj-mm-dd); `null` is gesloten. */
export type Exceptions = Readonly<Record<string, DayHours>>;

export interface Status {
  open: boolean;
  short: string;
  long: string;
}

const LOWER_DAYS = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];

export function toMinutes(time: string): number {
  const [h = '0', m = '0'] = time.split(':');
  return Number(h) * 60 + Number(m);
}

/** Dag en tijd in Nederland, ook als de bezoeker in een andere tijdzone zit. */
export function nowInNL(date: Date = new Date()): Now {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Amsterdam',
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const minutes = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
    const iso = `${get('year')}-${get('month')}-${get('day')}`;
    if (day < 0 || Number.isNaN(minutes) || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error('tijd onbekend');
    return { day, minutes, date: iso };
  } catch {
    const pad = (n: number) => String(n).padStart(2, '0');
    return {
      day: date.getDay(),
      minutes: date.getHours() * 60 + date.getMinutes(),
      date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    };
  }
}

/** Een datum (jjjj-mm-dd) een aantal dagen verder of terug. */
export function addDays(date: string, days: number): string {
  const [y = 0, m = 1, d = 1] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** De tijden op een bepaalde datum: een afwijkende dag gaat voor op de gewone week. */
export function hoursOn(
  hours: readonly DayHours[],
  exceptions: Exceptions,
  date: string,
  day: number,
): DayHours {
  return Object.hasOwn(exceptions, date) ? (exceptions[date] ?? null) : (hours[day] ?? null);
}

/** De datum van een weekdag (0 = zondag) in de week van vandaag, maandag tot en met zondag. */
export function dateInThisWeek(now: Now, day: number): string {
  const fromMonday = (d: number) => (d + 6) % 7;
  return addDays(now.date, fromMonday(day) - fromMonday(now.day));
}

export function formatHours(day: DayHours): string {
  return day ? `${day[0]} – ${day[1]}` : 'Gesloten';
}

export function getStatus(hours: readonly DayHours[], now: Now, exceptions: Exceptions = {}): Status {
  const today = hoursOn(hours, exceptions, now.date, now.day);
  if (today && now.minutes >= toMinutes(today[0]) && now.minutes < toMinutes(today[1])) {
    return { open: true, short: `Nu open · tot ${today[1]}`, long: `Nu open, tot ${today[1]}` };
  }
  if (today && now.minutes < toMinutes(today[0])) {
    return { open: false, short: `Vandaag open vanaf ${today[0]}`, long: `Open vanaf ${today[0]}` };
  }
  // Tot twee weken vooruit, zodat een week met afwijkende dagen ook goed gaat.
  for (let i = 1; i <= 14; i++) {
    const index = (now.day + i) % 7;
    const next = hoursOn(hours, exceptions, addDays(now.date, i), index);
    if (next) {
      const when = i === 1 ? 'morgen' : i < 7 ? LOWER_DAYS[index] : `${LOWER_DAYS[index]} over een week`;
      return {
        open: false,
        short: `Gesloten · ${when} vanaf ${next[0]}`,
        long: `Nu gesloten, ${when} open vanaf ${next[0]}`,
      };
    }
  }
  return { open: false, short: 'Gesloten', long: 'Nu gesloten' };
}
