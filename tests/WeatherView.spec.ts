import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import WeatherIcon from '@/components/WeatherIcon.vue';
import WeatherView from '@/components/WeatherView.vue';
import type { Weather } from '@/utils/api';
import { DEFAULT_PLACE } from '@/utils/settings';
import { describeWeather } from '@/utils/weather-codes';

const weather: Weather = {
  place: DEFAULT_PLACE,
  unit: 'imperial',
  fetchedAt: 0,
  timezone: 'America/Los_Angeles',
  time: Date.UTC(2026, 11, 15, 20) / 1000,
  sunrise: 0,
  sunset: 0,
  temperature: 51.6,
  high: 58.1,
  low: 40.2,
  humidity: 30,
  code: 45,
  isDay: true,
  windSpeed: 7.4,
  windDirection: 200,
  pressure: 1013.25,
  visibility: 16093.44,
};

describe('WeatherView', () => {
  it('shows a spinner while loading with nothing cached', () => {
    const wrapper = mount(WeatherView, { props: { weather: null, status: 'loading' } });
    expect(wrapper.find('[role="status"]').text()).toContain('Loading weather');
  });

  it('shows an error with a retry button', async () => {
    const wrapper = mount(WeatherView, { props: { weather: null, status: 'error' } });
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('retry')).toHaveLength(1);
  });

  it('renders the weather', () => {
    const text = mount(WeatherView, { props: { weather, status: 'ready' } }).text();
    for (const expected of [
      'Tue, Dec 15, 2026',
      'Las Vegas',
      'Nevada, United States',
      '52°F',
      '40°',
      '58°',
      'Fog',
      'SSW 7 mph',
      '30%',
      '29.92 inHg',
      '10 mi',
    ]) {
      expect(text).toContain(expected);
    }
  });

  it('keeps showing cached weather while a refresh is loading', () => {
    const wrapper = mount(WeatherView, { props: { weather, status: 'loading' } });
    expect(wrapper.text()).toContain('Las Vegas');
  });
});

describe('WeatherIcon', () => {
  // Guards the WMO → icon map against names with no matching file.
  it.each([0, 1, 2, 3, 45, 51, 56, 61, 71, 95, 96])('has an icon file for code %i', (code) => {
    for (const isDay of [true, false]) {
      const { icon } = describeWeather(code, isDay);
      const html = mount(WeatherIcon, { props: { name: icon } }).html();
      const fallback = mount(WeatherIcon, { props: { name: 'cloud' } }).html();
      if (icon !== 'cloud') expect(html, icon).not.toBe(fallback);
    }
  });
});
