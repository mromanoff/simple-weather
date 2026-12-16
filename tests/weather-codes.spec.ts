import { describe, expect, it } from 'vitest';
import { ICON_NAMES } from '@/utils/meteocons';
import { describeWeather } from '@/utils/weather-codes';

// Every code in Open-Meteo's WMO table (https://open-meteo.com/en/docs).
const WMO_CODES = [
  0, 1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86,
  95, 96, 97, 99,
];

describe('describeWeather', () => {
  it.each(WMO_CODES)('maps WMO code %i to a description and day/night icons', (code) => {
    const day = describeWeather(code, true);
    const night = describeWeather(code, false);
    expect(day.description).not.toBe('Unknown');
    // Every mapped name must have its file in assets/meteocons/.
    expect(ICON_NAMES).toContain(day.icon);
    expect(ICON_NAMES).toContain(night.icon);
  });

  it('uses day and night variants', () => {
    expect(describeWeather(0, true)).toEqual({ description: 'Clear sky', icon: 'clear-day' });
    expect(describeWeather(0, false)).toEqual({ description: 'Clear sky', icon: 'clear-night' });
  });

  it('shows intensity as cloud cover: slight, moderate, heavy', () => {
    expect(describeWeather(61, true).icon).toBe('partly-cloudy-day-rain');
    expect(describeWeather(63, true).icon).toBe('overcast-day-rain');
    expect(describeWeather(65, false).icon).toBe('extreme-night-rain');
  });

  it('falls back to "not available" for unknown codes', () => {
    expect(describeWeather(42, true)).toEqual({ description: 'Unknown', icon: 'not-available' });
    expect(ICON_NAMES).toContain('not-available');
  });
});
