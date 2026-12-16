import { vi } from 'vitest';
import type { Place } from '@/utils/api';

export const lasVegas: Place = {
  name: 'Las Vegas',
  region: 'Nevada',
  country: 'United States',
  latitude: 36.17497,
  longitude: -115.13722,
};

// A trimmed Open-Meteo forecast response (imperial, timeformat=unixtime).
export const forecastResponse = {
  timezone: 'America/Los_Angeles',
  current: {
    time: 1797345000,
    temperature_2m: 51.3,
    relative_humidity_2m: 30,
    weather_code: 1,
    is_day: 1,
    wind_speed_10m: 7.4,
    wind_direction_10m: 200,
    pressure_msl: 1013.2,
    visibility: 16093,
  },
  daily: {
    temperature_2m_max: [58.1],
    temperature_2m_min: [40.2],
    sunrise: [1797317000],
    sunset: [1797352000],
  },
};

/** Stubs `fetch` with `impl` (e.g. to reject or never settle). */
export function mockFetchImpl(impl: () => Promise<unknown>) {
  // Typed like fetch's arguments so tests can read `mock.calls[n]` (url, init).
  const fn = vi.fn<(url: string | URL, init: RequestInit) => Promise<unknown>>(impl);
  vi.stubGlobal('fetch', fn);
  return fn;
}

/** Stubs `fetch` to answer every request with `body` (HTTP 200, or 500 when `ok` is false). */
export const mockFetch = (body: unknown, ok = true) =>
  mockFetchImpl(() => Promise.resolve({ ok, status: ok ? 200 : 500, json: async () => body }));

/** Stubs `navigator.geolocation` to succeed with a position or fail with a GeolocationPositionError code. */
export function mockGeolocation(result: { coords: object } | { code: number }) {
  vi.stubGlobal('navigator', {
    ...navigator,
    geolocation: {
      getCurrentPosition: (ok: (p: unknown) => void, fail: (e: unknown) => void) =>
        'coords' in result ? ok(result) : fail(result),
    },
  });
}
