import { describe, expect, it } from 'vitest';
import { fetchWeather, reverseGeocode, searchCities, type Place } from '@/utils/api';
import { forecastResponse, mockFetch } from './fixtures';

const vegas: Place = {
  name: 'Las Vegas',
  region: 'Nevada',
  country: 'United States',
  latitude: 36.17,
  longitude: -115.14,
};

describe('fetchWeather', () => {
  it('requests Fahrenheit and mph for imperial and maps the response', async () => {
    const fetch = mockFetch(forecastResponse);
    const weather = await fetchWeather(vegas, 'imperial');

    const url = new URL(fetch.mock.calls[0]![0]);
    expect(url.host).toBe('api.open-meteo.com');
    expect(url.searchParams.get('latitude')).toBe('36.17');
    expect(url.searchParams.get('temperature_unit')).toBe('fahrenheit');
    expect(url.searchParams.get('wind_speed_unit')).toBe('mph');
    expect(url.searchParams.get('timeformat')).toBe('unixtime');

    expect(weather).toMatchObject({
      place: vegas,
      unit: 'imperial',
      timezone: 'America/Los_Angeles',
      temperature: 51.3,
      code: 1,
      isDay: true,
      high: 58.1,
      low: 40.2,
      sunrise: 1797317000,
    });
  });

  it('uses the API defaults (°C, km/h) for metric', async () => {
    const fetch = mockFetch(forecastResponse);
    await fetchWeather(vegas, 'metric');
    const url = new URL(fetch.mock.calls[0]![0]);
    expect(url.searchParams.has('temperature_unit')).toBe(false);
    expect(url.searchParams.has('wind_speed_unit')).toBe(false);
  });

  it('throws on an HTTP error', async () => {
    mockFetch({}, false);
    await expect(fetchWeather(vegas, 'metric')).rejects.toThrow('500');
  });

  it('throws on a 200 response missing its weather blocks', async () => {
    mockFetch({ timezone: 'UTC' });
    await expect(fetchWeather(vegas, 'metric')).rejects.toThrow('Unexpected');
  });

  it('gives every request a timeout signal', async () => {
    const fetch = mockFetch(forecastResponse);
    await fetchWeather(vegas, 'metric');
    expect(fetch.mock.calls[0]![1].signal).toBeInstanceOf(AbortSignal);
  });
});

describe('searchCities', () => {
  it('maps geocoding results to places', async () => {
    mockFetch({
      results: [
        {
          name: 'Paris',
          admin1: 'Île-de-France',
          country: 'France',
          latitude: 48.85,
          longitude: 2.35,
        },
      ],
    });
    expect(await searchCities('Paris')).toEqual([
      {
        name: 'Paris',
        region: 'Île-de-France',
        country: 'France',
        latitude: 48.85,
        longitude: 2.35,
      },
    ]);
  });

  it('returns no places when the API has no results field', async () => {
    mockFetch({ generationtime_ms: 0.1 });
    expect(await searchCities('zzzz')).toEqual([]);
  });
});

describe('reverseGeocode', () => {
  it('can be cancelled', async () => {
    const fetch = mockFetch({ city: 'Las Vegas', principalSubdivision: '', countryName: '' });
    const controller = new AbortController();
    await reverseGeocode(36.1, -115.1, controller.signal);
    controller.abort();
    expect(fetch.mock.calls[0]![1].signal?.aborted).toBe(true);
  });

  it('uses the city, falling back to the locality', async () => {
    mockFetch({
      city: '',
      locality: 'Paradise',
      principalSubdivision: 'Nevada',
      countryName: 'United States',
    });
    expect(await reverseGeocode(36.1, -115.1)).toEqual({
      name: 'Paradise',
      region: 'Nevada',
      country: 'United States',
      latitude: 36.1,
      longitude: -115.1,
    });
  });
});
