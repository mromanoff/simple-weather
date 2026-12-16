import { storage } from 'wxt/utils/storage';
import type { Place, Weather } from './api';
import type { Unit } from './format';

// Regions where °F is the everyday unit.
const FAHRENHEIT_REGIONS = new Set([
  'US',
  'PR',
  'GU',
  'VI',
  'AS',
  'MP',
  'BS',
  'BZ',
  'KY',
  'PW',
  'LR',
]);

/** The unit people in this language's region expect: `en-US` → imperial, `en-GB` → metric. */
export function localeUnit(language: string): Unit {
  try {
    const { region } = new Intl.Locale(language).maximize();
    return region && FAHRENHEIT_REGIONS.has(region) ? 'imperial' : 'metric';
  } catch {
    return 'metric';
  }
}

// Settings sync across the user's Chrome profiles; the weather cache stays on this device.
// No place until the user picks one: the popup asks for it first (WelcomeView).
export const placeItem = storage.defineItem<Place>('sync:place');
export const unitItem = storage.defineItem<Unit>('sync:unit', {
  fallback: localeUnit(navigator.language),
});
export const weatherItem = storage.defineItem<Weather>('local:weather');
