import type { Unit } from './format';

export interface Place {
  name: string;
  region?: string;
  /** Open-Meteo omits it for some results */
  country?: string;
  latitude: number;
  longitude: number;
}

export interface Weather {
  place: Place;
  unit: Unit;
  /** ms since epoch, for cache staleness */
  fetchedAt: number;
  /** IANA zone of the place, e.g. America/Los_Angeles */
  timezone: string;
  /** unix seconds; time, sunrise and sunset */
  time: number;
  sunrise: number;
  sunset: number;
  temperature: number;
  high: number;
  low: number;
  humidity: number;
  code: number;
  isDay: boolean;
  /** in mph (imperial) or km/h (metric) */
  windSpeed: number;
  windDirection: number;
  /** sea-level pressure, hPa */
  pressure: number;
  /** meters; null when the weather model has no visibility for this place */
  visibility: number | null;
}

// A stalled request would leave the spinner (or "Finding your location…") up forever.
const TIMEOUT_MS = 10_000;

async function getJson<T>(url: URL, signal?: AbortSignal): Promise<T> {
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  const res = await fetch(url, { signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
  if (!res.ok) throw new Error(`Request failed: HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

interface ForecastResponse {
  timezone: string;
  current: {
    time: number;
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
    is_day: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    pressure_msl: number;
    visibility: number | null;
  };
  daily: {
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: number[];
    sunset: number[];
  };
}

export async function fetchWeather(place: Place, unit: Unit, signal?: AbortSignal) {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current:
      'temperature_2m,relative_humidity_2m,weather_code,is_day,wind_speed_10m,wind_direction_10m,pressure_msl,visibility',
    daily: 'temperature_2m_max,temperature_2m_min,sunrise,sunset',
    forecast_days: '1',
    timezone: 'auto',
    timeformat: 'unixtime',
    ...(unit === 'imperial' && { temperature_unit: 'fahrenheit', wind_speed_unit: 'mph' }),
  }).toString();

  const { timezone, current: c, daily: d } = await getJson<ForecastResponse>(url, signal);
  // A 200 with a missing block would crash the render later; fail here so the error screen shows.
  if (!c || !d?.sunrise?.length || !d.sunset?.length)
    throw new Error('Unexpected weather response');
  return {
    place,
    unit,
    fetchedAt: Date.now(),
    timezone,
    time: c.time,
    sunrise: d.sunrise[0]!,
    sunset: d.sunset[0]!,
    temperature: c.temperature_2m,
    high: d.temperature_2m_max[0]!,
    low: d.temperature_2m_min[0]!,
    humidity: c.relative_humidity_2m,
    code: c.weather_code,
    isDay: c.is_day === 1,
    windSpeed: c.wind_speed_10m,
    windDirection: c.wind_direction_10m,
    pressure: c.pressure_msl,
    visibility: c.visibility,
  } satisfies Weather;
}

interface GeocodingResponse {
  results?: {
    name: string;
    admin1?: string;
    country?: string;
    latitude: number;
    longitude: number;
  }[];
}

export async function searchCities(query: string, signal?: AbortSignal): Promise<Place[]> {
  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.search = new URLSearchParams({ name: query, count: '5', language: 'en' }).toString();
  const { results = [] } = await getJson<GeocodingResponse>(url, signal);
  return results.map(({ name, admin1, country, latitude, longitude }) => ({
    name,
    region: admin1,
    country,
    latitude,
    longitude,
  }));
}

interface ReverseGeocodeResponse {
  city: string;
  locality: string;
  principalSubdivision: string;
  countryName: string;
}

// Open-Meteo has no coordinates → name lookup, so "Use my location" names the place via
// BigDataCloud's keyless client-side endpoint.
export async function reverseGeocode(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<Place> {
  const url = new URL('https://api.bigdatacloud.net/data/reverse-geocode-client');
  url.search = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: 'en',
  }).toString();
  const r = await getJson<ReverseGeocodeResponse>(url, signal);
  return {
    name: r.city || r.locality || 'Current location',
    region: r.principalSubdivision || undefined,
    country: r.countryName,
    latitude,
    longitude,
  };
}
