import { describe, expect, it } from 'vitest';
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
    expect(day.icon).toBeTruthy();
    expect(night.icon).toBeTruthy();
  });

  it('uses day and night variants', () => {
    expect(describeWeather(0, true)).toEqual({ description: 'Clear sky', icon: 'sunny-day' });
    expect(describeWeather(0, false)).toEqual({ description: 'Clear sky', icon: 'moon' });
  });

  it('maps the conditions the 2019 set lacked to the new icons', () => {
    expect(describeWeather(45, true).icon).toBe('fog');
    expect(describeWeather(66, false).icon).toBe('sleet');
    expect(describeWeather(73, true).icon).toBe('snow');
  });

  it('falls back to a plain cloud for unknown codes', () => {
    expect(describeWeather(42, true)).toEqual({ description: 'Unknown', icon: 'cloud' });
  });
});
