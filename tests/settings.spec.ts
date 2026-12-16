import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import LocationSearch from '@/components/LocationSearch.vue';
import SettingsView from '@/components/SettingsView.vue';
import { getCurrentPlace } from '@/utils/location';
import { localeUnit, placeItem, unitItem } from '@/utils/settings';
import { mockFetch, mockFetchImpl, mockGeolocation } from './fixtures';

const paris = {
  name: 'Paris',
  admin1: 'Île-de-France',
  country: 'France',
  latitude: 48.85,
  longitude: 2.35,
};
const lyon = {
  name: 'Lyon',
  admin1: 'Auvergne',
  country: 'France',
  latitude: 45.75,
  longitude: 4.85,
};

describe('localeUnit', () => {
  it('picks °F where it is the everyday unit and °C elsewhere', () => {
    expect(localeUnit('en-US')).toBe('imperial');
    expect(localeUnit('en')).toBe('imperial');
    expect(localeUnit('es-PR')).toBe('imperial');
    expect(localeUnit('en-GB')).toBe('metric');
    expect(localeUnit('de')).toBe('metric');
    expect(localeUnit('ja-JP')).toBe('metric');
    expect(localeUnit('not a locale')).toBe('metric');
  });
});

describe('LocationSearch', () => {
  it('debounces, lists results and selects one with the keyboard', async () => {
    vi.useFakeTimers();
    const fetch = mockFetch({ results: [paris, lyon] });
    const wrapper = mount(LocationSearch, { props: { placeholder: '' } });
    const input = wrapper.find('input');

    await input.setValue('Pa');
    await input.setValue('Par');
    await vi.advanceTimersByTimeAsync(300);
    await flushPromises();

    expect(fetch).toHaveBeenCalledOnce();
    expect(new URL(fetch.mock.calls[0]![0]).searchParams.get('name')).toBe('Par');
    expect(wrapper.findAll('[role="option"]').map((o) => o.text())).toEqual([
      'Paris, Île-de-France, France',
      'Lyon, Auvergne, France',
    ]);
    expect(wrapper.text()).toContain('2 cities found');

    await input.trigger('keydown', { key: 'ArrowDown' });
    await input.trigger('keydown', { key: 'ArrowDown' });
    expect(input.attributes('aria-activedescendant')).toMatch(/option-1$/);
    await input.trigger('keydown', { key: 'Escape' });
    expect(input.attributes('aria-activedescendant')).toBeUndefined();
    expect(input.attributes('aria-expanded')).toBe('false');
    await input.trigger('keydown', { key: 'ArrowDown' }); // reopens
    await input.trigger('keydown', { key: 'ArrowDown' });
    await input.trigger('keydown', { key: 'ArrowDown' });
    await input.trigger('keydown', { key: 'Enter' });

    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ name: 'Lyon', latitude: 45.75 });
    expect((input.element as HTMLInputElement).value).toBe('');
  });

  it('closes stale suggestions as soon as the text changes, and ArrowUp wraps to the last', async () => {
    vi.useFakeTimers();
    mockFetch({ results: [paris, lyon] });
    const wrapper = mount(LocationSearch, { props: { placeholder: '' } });
    const input = wrapper.find('input');
    await input.setValue('Par');
    await vi.advanceTimersByTimeAsync(300);
    await flushPromises();
    expect(input.attributes('aria-expanded')).toBe('true');

    await input.trigger('keydown', { key: 'ArrowUp' });
    expect(input.attributes('aria-activedescendant')).toMatch(/option-1$/);

    await input.setValue('Parm');
    expect(input.attributes('aria-expanded')).toBe('false');
    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('select')).toBeUndefined();
  });

  it('says whether a failed search was offline or the service', async () => {
    vi.useFakeTimers();
    mockFetchImpl(() => Promise.reject(new TypeError('Failed to fetch')));
    const online = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const wrapper = mount(LocationSearch, { props: { placeholder: '' } });
    await wrapper.find('input').setValue('Paris');
    await vi.advanceTimersByTimeAsync(300);
    await flushPromises();
    expect(wrapper.text()).toContain('You’re offline');

    online.mockReturnValue(true);
    await wrapper.find('input').setValue('Parisx');
    await vi.advanceTimersByTimeAsync(300);
    await flushPromises();
    expect(wrapper.text()).toContain('Search is unavailable');
    online.mockRestore();
  });

  it('does not search for a single character and says when nothing matches', async () => {
    vi.useFakeTimers();
    const fetch = mockFetch({});
    const wrapper = mount(LocationSearch, { props: { placeholder: '' } });

    await wrapper.find('input').setValue('P');
    await vi.advanceTimersByTimeAsync(300);
    expect(fetch).not.toHaveBeenCalled();

    await wrapper.find('input').setValue('Pzzz');
    await vi.advanceTimersByTimeAsync(300);
    await flushPromises();
    expect(wrapper.text()).toContain('No matching cities');
  });
});

describe('getCurrentPlace', () => {
  it('names the position via reverse geocoding', async () => {
    mockGeolocation({ coords: { latitude: 36.1, longitude: -115.1 } });
    mockFetch({ city: 'Las Vegas', principalSubdivision: 'Nevada', countryName: 'United States' });
    expect(await getCurrentPlace()).toMatchObject({ name: 'Las Vegas', latitude: 36.1 });
  });

  it('still returns the coordinates if naming fails', async () => {
    mockGeolocation({ coords: { latitude: 36.1, longitude: -115.1 } });
    mockFetchImpl(() => Promise.reject(new TypeError('offline')));
    expect(await getCurrentPlace()).toMatchObject({ name: 'Current location', latitude: 36.1 });
  });

  it('explains a denied permission', async () => {
    mockGeolocation({ code: 1 });
    await expect(getCurrentPlace()).rejects.toThrow('Location access is off');
  });
});

describe('SettingsView', () => {
  it('keeps Use my location a quiet text action', () => {
    const button = mount(SettingsView).get('.LocateButton--link');
    expect(button.text()).toBe('Use my location');
    expect(button.classes()).not.toContain('button-primary');
  });

  it('credits GeoNames next to place search (Open-Meteo geocoding terms)', () => {
    const wrapper = mount(SettingsView);
    expect(wrapper.find('a[href="https://www.geonames.org"]').exists()).toBe(true);
    // BigDataCloud asks for no credit and bars use of its name: PRIVACY.md discloses it instead.
    expect(wrapper.find('a[href*="bigdatacloud"]').exists()).toBe(false);
  });

  it('labels the unit choice for everyone, not only screen readers', () => {
    const wrapper = mount(SettingsView);
    const group = wrapper.get('[role="group"]');
    expect(wrapper.get(`#${group.attributes('aria-labelledby')}`).text()).toBe('Temperature');
  });

  it('names every labelled button with its visible text (WCAG 2.5.3)', () => {
    for (const button of mount(SettingsView).findAll('button[aria-label]'))
      expect(button.attributes('aria-label')).toContain(button.text());
  });

  it('saves the unit', async () => {
    const wrapper = mount(SettingsView);
    await flushPromises();
    expect(wrapper.find('[aria-label="°F Fahrenheit"]').attributes('aria-pressed')).toBe('true');

    await wrapper.find('[aria-label="°C Celsius"]').trigger('click');
    expect(await unitItem.getValue()).toBe('metric');
    expect(wrapper.find('[aria-label="°C Celsius"]').attributes('aria-pressed')).toBe('true');
  });

  it('saves my location and returns to the weather', async () => {
    mockGeolocation({ coords: { latitude: 36.1, longitude: -115.1 } });
    mockFetch({ city: 'Las Vegas', principalSubdivision: 'Nevada', countryName: 'United States' });
    const wrapper = mount(SettingsView);

    await wrapper
      .findAll('button')
      .find((b) => b.text() === 'Use my location')!
      .trigger('click');
    await flushPromises();

    expect(await placeItem.getValue()).toMatchObject({ name: 'Las Vegas', latitude: 36.1 });
    expect(wrapper.emitted('done')).toHaveLength(1);
  });

  it('stays on settings with an error when the chosen city cannot be saved', async () => {
    vi.spyOn(placeItem, 'setValue').mockRejectedValue(new Error('quota'));
    const wrapper = mount(SettingsView);
    wrapper.findComponent(LocationSearch).vm.$emit('select', { ...paris, region: 'Île-de-France' });
    await flushPromises();
    expect(wrapper.find('[role="alert"]').text()).toContain('Couldn’t save your city');
    expect(wrapper.emitted('done')).toBeUndefined();
  });

  it('shows why my location failed', async () => {
    mockGeolocation({ code: 3 });
    const wrapper = mount(SettingsView);
    await wrapper
      .findAll('button')
      .find((b) => b.text() === 'Use my location')!
      .trigger('click');
    await flushPromises();
    expect(wrapper.find('[role="alert"]').text()).toContain('took too long');
    expect(wrapper.emitted('done')).toBeUndefined();
  });
});
