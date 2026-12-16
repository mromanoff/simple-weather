export type Unit = 'metric' | 'imperial';

const sector = (degrees: number) => Math.round(degrees / 22.5) % 16;

const COMPASS = 'N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW'.split(' ');

const COMPASS_WORDS = [
  'north',
  'north-northeast',
  'northeast',
  'east-northeast',
  'east',
  'east-southeast',
  'southeast',
  'south-southeast',
  'south',
  'south-southwest',
  'southwest',
  'west-southwest',
  'west',
  'west-northwest',
  'northwest',
  'north-northwest',
];

/** "SSW" spoken as screen readers should say it: the direction the wind blows from. */
export const compassWords = (degrees: number) => COMPASS_WORDS[sector(degrees)]!;

export function compassDirection(degrees: number): string {
  return COMPASS[sector(degrees)]!;
}

const round = (n: number, digits = 0) => +n.toFixed(digits);

export function formatPressure(hPa: number, unit: Unit): string {
  return unit === 'imperial' ? `${round(hPa * 0.02953, 2)} inHg` : `${round(hPa)} hPa`;
}

export function formatVisibility(meters: number | null, unit: Unit): string {
  if (meters === null) return '—';
  return unit === 'imperial'
    ? `${round(meters / 1609.344, 1)} mi`
    : `${round(meters / 1000, 1)} km`;
}

// The API returns wind already in mph or km/h, per the requested unit.
export function formatWindSpeed(speed: number, unit: Unit): string {
  return `${Math.round(speed)} ${unit === 'imperial' ? 'mph' : 'km/h'}`;
}

// Times are shown in the place's zone. The locale defaults to the user's, so they
// get their usual 12- or 24-hour clock (replaces the 2019 country list).
export function formatTime(unixSeconds: number, timeZone: string, locale?: string): string {
  return new Intl.DateTimeFormat(locale, { timeStyle: 'short', timeZone }).format(
    unixSeconds * 1000,
  );
}

export function formatDate(unixSeconds: number, timeZone: string, locale?: string): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone,
  }).format(unixSeconds * 1000);
}
