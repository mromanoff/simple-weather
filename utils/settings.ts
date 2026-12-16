import { storage } from 'wxt/utils/storage';
import type { Place, Weather } from './api';
import type { Unit } from './format';

export const DEFAULT_PLACE: Place = {
  name: 'Las Vegas',
  region: 'Nevada',
  country: 'United States',
  latitude: 36.17497,
  longitude: -115.13722,
};

// Settings sync across the user's Chrome profiles; the weather cache stays on this device.
export const placeItem = storage.defineItem<Place>('sync:place', { fallback: DEFAULT_PLACE });
export const unitItem = storage.defineItem<Unit>('sync:unit', { fallback: 'imperial' });
export const weatherItem = storage.defineItem<Weather>('local:weather');
