import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import WeatherIcon from '@/components/WeatherIcon.vue';
import WeatherView from '@/components/WeatherView.vue';
import type { Weather } from '@/utils/api';
import { maskSrc, MONO_ICON_NAMES } from '@/utils/meteocons';
import { lasVegas } from './fixtures';

const weather: Weather = {
  place: lasVegas,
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

  it('says what is loading, in words as well as for screen readers', () => {
    const wrapper = mount(WeatherView, { props: { weather: null, status: 'loading' } });
    expect(wrapper.get('.Spinner-text').text()).toBe('Loading weather…');
  });

  it('shows an error with a retry button', async () => {
    const wrapper = mount(WeatherView, { props: { weather: null, status: 'error' } });
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('retry')).toHaveLength(1);
  });

  it('says offline when the load failed offline, otherwise blames the service', () => {
    const props = { weather: null, status: 'error' as const };
    expect(mount(WeatherView, { props: { ...props, failure: 'offline' } }).text()).toContain(
      'offline',
    );
    expect(mount(WeatherView, { props: { ...props, failure: 'service' } }).text()).toContain(
      'didn’t respond',
    );
  });

  it('shows when the weather was updated and refreshes on tap', async () => {
    const wrapper = mount(WeatherView, {
      props: { weather: { ...weather, fetchedAt: Date.UTC(2026, 11, 15, 20, 5) }, status: 'ready' },
    });
    const button = wrapper.get('button[aria-label="Refresh weather"]');
    expect(button.text()).toMatch(/^Updated 12:05/);
    await button.trigger('click');
    expect(wrapper.emitted('retry')).toHaveLength(1);

    await wrapper.setProps({ stale: true });
    expect(button.text()).toBe(`Old data · ${button.text().split(' · ')[1]}`);
    await wrapper.setProps({ refreshing: true });
    expect(button.text()).toBe('Updating…');
    expect(button.attributes('disabled')).toBeDefined();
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
  const svgOf = async (name: string) => {
    const img = mount(WeatherIcon, { props: { name } }).get('img');
    await vi.waitFor(() => expect(img.attributes('src')).toBeTruthy());
    return decodeURIComponent(img.attributes('src')!.split(',')[1]!);
  };

  it('is a decorative animated image', async () => {
    const img = mount(WeatherIcon, { props: { name: 'clear-day' } }).get('img');
    expect(img.attributes('alt')).toBe('');
    expect(await svgOf('clear-day')).toMatch(/<animate/);
  });

  it('has a monochrome file for every detail-row icon', () => {
    for (const name of ['wind', 'humidity', 'barometer', 'mist', 'sunrise', 'sunset'])
      expect(MONO_ICON_NAMES).toContain(name);
  });

  it('makes still, colour-swapped masks for the detail rows', () => {
    const svg = decodeURIComponent(maskSrc('humidity').split(',')[1]!);
    expect(svg).toMatch(/^<svg/);
    expect(svg).not.toMatch(/<animate/);
    expect(svg).not.toMatch(/"black"[\s\S]*"black"/); // was one white detail
    expect(svg).toMatch(/"white"/);
    // Wind's lines are dashed only for its draw-on animation.
    expect(decodeURIComponent(maskSrc('wind'))).not.toMatch(/stroke-dasharray/);
  });

  it('shows a still frame when the user prefers reduced motion', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce') }));
    const svg = await svgOf('thunderstorms-day-rain');
    expect(svg).toMatch(/^<svg/);
    expect(svg).not.toMatch(/<animate|<set\b/);
  });
});
