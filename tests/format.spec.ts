import { describe, expect, it } from 'vitest';
import {
  compassDirection,
  compassWords,
  formatDate,
  formatPressure,
  formatTime,
  formatVisibility,
  formatWindSpeed,
} from '@/utils/format';

describe('compassDirection', () => {
  it.each([
    [0, 'N'],
    [11, 'N'],
    [12, 'NNE'],
    [90, 'E'],
    [200, 'SSW'],
    [349, 'N'],
    [360, 'N'],
  ])('%i° is %s', (deg, expected) => {
    expect(compassDirection(deg)).toBe(expected);
  });
});

describe('compassWords', () => {
  it('spells out the direction for screen readers', () => {
    expect(compassWords(200)).toBe('south-southwest');
    expect(compassWords(360)).toBe('north');
  });
});

describe('unit formatting', () => {
  it('shows pressure in inHg for imperial and hPa for metric', () => {
    expect(formatPressure(1013.25, 'imperial')).toBe('29.92 inHg');
    expect(formatPressure(1013.25, 'metric')).toBe('1013 hPa');
  });

  it('shows visibility in miles or kilometres', () => {
    expect(formatVisibility(16093.44, 'imperial')).toBe('10 mi');
    expect(formatVisibility(24140, 'metric')).toBe('24.1 km');
    expect(formatVisibility(null, 'metric')).toBe('—');
  });

  it('rounds wind speed, which the API already returns in the chosen unit', () => {
    expect(formatWindSpeed(5.6, 'imperial')).toBe('6 mph');
    expect(formatWindSpeed(5.4, 'metric')).toBe('5 km/h');
  });
});

describe('time formatting in the place’s time zone', () => {
  // 2026-12-15 14:30 UTC
  const t = Date.UTC(2026, 11, 15, 14, 30) / 1000;

  it('formats time in the given zone, not the machine’s', () => {
    expect(formatTime(t, 'Asia/Tokyo', 'en-GB')).toBe('23:30');
    expect(formatTime(t, 'America/Los_Angeles', 'en-US')).toBe('6:30 AM');
  });

  it('formats the date in the given zone', () => {
    // 14:30 UTC is 23:30 on Dec 15 in Tokyo; an hour later it is Dec 16 there.
    expect(formatDate(t, 'Asia/Tokyo', 'en-US')).toBe('Tue, Dec 15, 2026');
    expect(formatDate(t + 3600, 'Asia/Tokyo', 'en-US')).toBe('Wed, Dec 16, 2026');
  });
});
