// WMO weather codes as returned by Open-Meteo, mapped to a description and a Meteocons icon
// (day, night) in assets/meteocons/. Intensity follows cloud cover:
// slight → partly-cloudy, moderate → overcast, heavy → extreme.
const CODES: Record<number, [description: string, day: string, night: string]> = {
  0: ['Clear sky', 'clear-day', 'clear-night'],
  1: ['Mainly clear', 'mostly-clear-day', 'mostly-clear-night'],
  2: ['Partly cloudy', 'partly-cloudy-day', 'partly-cloudy-night'],
  3: ['Overcast', 'overcast-day', 'overcast-night'],
  45: ['Fog', 'fog-day', 'fog-night'],
  48: ['Depositing rime fog', 'overcast-day-fog', 'overcast-night-fog'],
  51: ['Light drizzle', 'partly-cloudy-day-drizzle', 'partly-cloudy-night-drizzle'],
  53: ['Moderate drizzle', 'overcast-day-drizzle', 'overcast-night-drizzle'],
  55: ['Dense drizzle', 'extreme-day-drizzle', 'extreme-night-drizzle'],
  56: ['Light freezing drizzle', 'partly-cloudy-day-sleet', 'partly-cloudy-night-sleet'],
  57: ['Dense freezing drizzle', 'overcast-day-sleet', 'overcast-night-sleet'],
  61: ['Slight rain', 'partly-cloudy-day-rain', 'partly-cloudy-night-rain'],
  63: ['Moderate rain', 'overcast-day-rain', 'overcast-night-rain'],
  65: ['Heavy rain', 'extreme-day-rain', 'extreme-night-rain'],
  66: ['Light freezing rain', 'overcast-day-sleet', 'overcast-night-sleet'],
  67: ['Heavy freezing rain', 'extreme-day-sleet', 'extreme-night-sleet'],
  71: ['Slight snowfall', 'partly-cloudy-day-snow', 'partly-cloudy-night-snow'],
  73: ['Moderate snowfall', 'overcast-day-snow', 'overcast-night-snow'],
  75: ['Heavy snowfall', 'extreme-day-snow', 'extreme-night-snow'],
  77: ['Snow grains', 'overcast-day-snow', 'overcast-night-snow'],
  80: ['Slight rain showers', 'partly-cloudy-day-rain', 'partly-cloudy-night-rain'],
  81: ['Moderate rain showers', 'overcast-day-rain', 'overcast-night-rain'],
  82: ['Violent rain showers', 'extreme-day-rain', 'extreme-night-rain'],
  85: ['Slight snow showers', 'partly-cloudy-day-snow', 'partly-cloudy-night-snow'],
  86: ['Heavy snow showers', 'extreme-day-snow', 'extreme-night-snow'],
  95: ['Thunderstorm', 'thunderstorms-day-rain', 'thunderstorms-night-rain'],
  96: ['Thunderstorm with slight hail', 'thunderstorms-day-hail', 'thunderstorms-night-hail'],
  97: ['Heavy thunderstorm', 'thunderstorms-extreme-day-rain', 'thunderstorms-extreme-night-rain'],
  99: [
    'Thunderstorm with heavy hail',
    'thunderstorms-extreme-day-hail',
    'thunderstorms-extreme-night-hail',
  ],
};

export function describeWeather(code: number, isDay: boolean) {
  const entry = CODES[code];
  if (!entry) return { description: 'Unknown', icon: 'not-available' };
  return { description: entry[0], icon: isDay ? entry[1] : entry[2] };
}
