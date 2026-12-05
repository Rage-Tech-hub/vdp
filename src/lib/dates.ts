/**
 * Inspection dates are handled as plain YYYY-MM-DD strings in Africa/Lagos
 * time (UTC+1, no DST) so the client and server always agree.
 */
const LAGOS_OFFSET_MS = 60 * 60 * 1000;

export function lagosToday(): string {
  return new Date(Date.now() + LAGOS_OFFSET_MS).toISOString().slice(0, 10);
}

export function addDays(date: string, n: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function weekday(date: string): number {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

export function isValidDateString(date: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
}

/** Bookable days: from tomorrow, Monday–Saturday. */
export function inspectionDays(count = 14): string[] {
  const out: string[] = [];
  let cursor = addDays(lagosToday(), 1);
  let guard = 0;
  while (out.length < count && guard < 60) {
    if (weekday(cursor) !== 0) out.push(cursor);
    cursor = addDays(cursor, 1);
    guard++;
  }
  return out;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function describeDate(date: string) {
  const d = new Date(`${date}T12:00:00Z`);
  return {
    weekday: WEEKDAYS[d.getUTCDay()],
    day: d.getUTCDate(),
    month: MONTHS[d.getUTCMonth()],
    long: `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`,
  };
}
