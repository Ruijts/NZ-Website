// Rekent uit of het restaurant nu open is. Wordt in de browser gebruikt
// (de pagina's zelf zijn vooraf gebouwd en kennen het tijdstip niet).

import type { DayHours } from '../data/site';

export interface Now {
  day: number; // 0 = zondag
  minutes: number; // minuten sinds middernacht
}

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
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const minutes = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
    if (day < 0 || Number.isNaN(minutes)) throw new Error('tijd onbekend');
    return { day, minutes };
  } catch {
    return { day: date.getDay(), minutes: date.getHours() * 60 + date.getMinutes() };
  }
}

export function formatHours(day: DayHours): string {
  return day ? `${day[0]} – ${day[1]}` : 'Gesloten';
}

export function getStatus(hours: readonly DayHours[], now: Now): Status {
  const today = hours[now.day];
  if (today && now.minutes >= toMinutes(today[0]) && now.minutes < toMinutes(today[1])) {
    return { open: true, short: `Nu open · tot ${today[1]}`, long: `Nu open, tot ${today[1]}` };
  }
  if (today && now.minutes < toMinutes(today[0])) {
    return { open: false, short: `Vandaag open vanaf ${today[0]}`, long: `Open vanaf ${today[0]}` };
  }
  for (let i = 1; i <= 7; i++) {
    const index = (now.day + i) % 7;
    const next = hours[index];
    if (next) {
      const when = i === 1 ? 'morgen' : LOWER_DAYS[index];
      return {
        open: false,
        short: `Gesloten · ${when} vanaf ${next[0]}`,
        long: `Nu gesloten, ${when} open vanaf ${next[0]}`,
      };
    }
  }
  return { open: false, short: 'Gesloten', long: 'Nu gesloten' };
}
