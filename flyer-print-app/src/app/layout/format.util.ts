import { WorkingHours } from '../models/flyer.model';

export function formatPrice(value: number): string {
  return `${value.toFixed(2).replace('.', ',')} €`;
}

/** Splits a drink product name like "Softdrinks Dose (0,33 l)" into label + size. */
export function splitNameAndSize(name: string): { label: string; size: string } {
  const match = name.match(/^(.*)\(([^)]+)\)\s*$/);
  if (!match) {
    return { label: name, size: '' };
  }
  return { label: match[1].trim(), size: match[2].trim() };
}

const DAY_NAMES = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

/** Renders the structured working_hours map (day index -> ["HHMM-HHMM"]) into short display lines. */
export function formatWorkingHours(hours: WorkingHours): string[] {
  const toTime = (hhmm: string) => `${hhmm.slice(0, 2)}:${hhmm.slice(2)}`;
  const lines: string[] = [];
  for (let day = 0; day <= 6; day++) {
    const ranges = hours[String(day)];
    if (!ranges || ranges.length === 0) {
      continue;
    }
    const formatted = ranges
      .map((range) => {
        const [start, end] = range.split('-');
        return `${toTime(start)} - ${toTime(end)} Uhr`;
      })
      .join(', ');
    lines.push(`${DAY_NAMES[day]}: ${formatted}`);
  }
  return lines;
}
