// WMO weather codes as returned by Open-Meteo, mapped to a description and the
// 2019 icon set (day, night). fog/sleet/snow are the icons added in 2026.
const CODES: Record<number, [description: string, day: string, night: string]> = {
  0: ['Clear sky', 'sunny-day', 'moon'],
  1: ['Mainly clear', 'cloud-high-day', 'night-partly-cloud'],
  2: ['Partly cloudy', 'cloudy-day', 'cloudy-moon'],
  3: ['Overcast', 'more-cloudy-day', 'more-cloudy-moon'],
  45: ['Fog', 'fog', 'fog'],
  48: ['Depositing rime fog', 'fog', 'fog'],
  51: ['Light drizzle', 'rain-showers', 'night-rain-showers'],
  53: ['Moderate drizzle', 'rain-showers', 'night-rain-showers'],
  55: ['Dense drizzle', 'rain-showers', 'night-rain-showers'],
  56: ['Light freezing drizzle', 'sleet', 'sleet'],
  57: ['Dense freezing drizzle', 'sleet', 'sleet'],
  61: ['Slight rain', 'rain', 'night-dark-cloudy-rain'],
  63: ['Moderate rain', 'rain', 'night-dark-cloudy-rain'],
  65: ['Heavy rain', 'rain', 'night-dark-cloudy-rain'],
  66: ['Light freezing rain', 'sleet', 'sleet'],
  67: ['Heavy freezing rain', 'sleet', 'sleet'],
  71: ['Slight snowfall', 'snow', 'snow'],
  73: ['Moderate snowfall', 'snow', 'snow'],
  75: ['Heavy snowfall', 'snow', 'snow'],
  77: ['Snow grains', 'snow', 'snow'],
  80: ['Slight rain showers', 'rain-showers', 'night-rain-showers'],
  81: ['Moderate rain showers', 'rain-showers', 'night-rain-showers'],
  82: ['Violent rain showers', 'rain-showers', 'night-rain-showers'],
  85: ['Slight snow showers', 'snow', 'snow'],
  86: ['Heavy snow showers', 'snow', 'snow'],
  95: ['Thunderstorm', 'day-thunderstorm', 'night-thunderstorm'],
  96: ['Thunderstorm with slight hail', 'day-hail', 'night-hail'],
  97: ['Heavy thunderstorm', 'day-thunderstorm', 'night-thunderstorm'],
  99: ['Thunderstorm with heavy hail', 'day-hail', 'night-hail'],
};

export function describeWeather(code: number, isDay: boolean) {
  const entry = CODES[code];
  if (!entry) return { description: 'Unknown', icon: 'cloud' };
  return { description: entry[0], icon: isDay ? entry[1] : entry[2] };
}
