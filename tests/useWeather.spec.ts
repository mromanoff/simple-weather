import { flushPromises } from '@vue/test-utils';
import { effectScope } from 'vue';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useWeather } from '@/composables/useWeather';
import type { Weather } from '@/utils/api';
import { placeItem, unitItem, weatherItem } from '@/utils/settings';
import { forecastResponse, lasVegas, mockFetchImpl as mockFetch } from './fixtures';

const ok = () => Promise.resolve({ ok: true, json: async () => forecastResponse });

function run() {
  const scope = effectScope();
  const result = scope.run(() => useWeather())!;
  return { ...result, stop: () => scope.stop() };
}

const cached = (overrides: Partial<Weather> = {}): Weather => ({
  place: lasVegas,
  unit: 'imperial',
  fetchedAt: Date.now(),
  timezone: 'America/Los_Angeles',
  time: 0,
  temperature: 99,
  humidity: 0,
  code: 0,
  isDay: true,
  windSpeed: 0,
  windDirection: 0,
  pressure: 1000,
  visibility: 1000,
  high: 0,
  low: 0,
  sunrise: 0,
  sunset: 0,
  ...overrides,
});

beforeEach(async () => {
  vi.restoreAllMocks();
  await placeItem.setValue(lasVegas);
});

describe('useWeather', () => {
  it('waits for a place on first run, then loads it', async () => {
    await placeItem.removeValue();
    const fetch = mockFetch(ok);
    const { status, weather, stop } = run();
    await flushPromises();
    expect(status.value).toBe('unset');
    expect(fetch).not.toHaveBeenCalled();

    await placeItem.setValue(lasVegas);
    await flushPromises();
    expect(status.value).toBe('ready');
    expect(weather.value?.place.name).toBe('Las Vegas');
    stop();
  });

  it('fetches the saved place and caches the result', async () => {
    const fetch = mockFetch(ok);
    const { weather, status, stop } = run();
    expect(status.value).toBe('loading');
    await flushPromises();

    expect(fetch).toHaveBeenCalledOnce();
    expect(status.value).toBe('ready');
    expect(weather.value?.temperature).toBe(51.3);
    expect((await weatherItem.getValue())?.temperature).toBe(51.3);
    stop();
  });

  it('shows a fresh cache without fetching', async () => {
    await weatherItem.setValue(cached());
    const fetch = mockFetch(ok);
    const { weather, stop } = run();
    await flushPromises();
    expect(fetch).not.toHaveBeenCalled();
    expect(weather.value?.temperature).toBe(99);
    stop();
  });

  it('shows a stale cache, then replaces it', async () => {
    await weatherItem.setValue(cached({ fetchedAt: Date.now() - 60 * 60_000 }));
    mockFetch(ok);
    const { weather, stop } = run();
    await flushPromises();
    expect(weather.value?.temperature).toBe(51.3);
    stop();
  });

  it('ignores a cache for another unit', async () => {
    await weatherItem.setValue(cached({ unit: 'metric' }));
    const fetch = mockFetch(ok);
    const { stop } = run();
    await flushPromises();
    expect(fetch).toHaveBeenCalledOnce();
    stop();
  });

  it('reports an error when there is nothing to show', async () => {
    mockFetch(() => Promise.reject(new TypeError('Failed to fetch')));
    const { status, weather, stop } = run();
    await flushPromises();
    expect(status.value).toBe('error');
    expect(weather.value).toBeNull();
    stop();
  });

  it('records whether a failed load was offline', async () => {
    mockFetch(() => Promise.reject(new TypeError('Failed to fetch')));
    const online = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const { failure, status, stop } = run();
    await flushPromises();
    expect(status.value).toBe('error');
    expect(failure.value).toBe('offline');
    online.mockRestore();
    stop();
  });

  it('keeps showing the stale cache if the refresh fails', async () => {
    await weatherItem.setValue(cached({ fetchedAt: 0 }));
    mockFetch(() => Promise.reject(new TypeError('Failed to fetch')));
    const { status, weather, stale, refreshing, stop } = run();
    await flushPromises();
    expect(status.value).toBe('ready');
    expect(weather.value?.temperature).toBe(99);
    expect(stale.value).toBe(true);
    expect(refreshing.value).toBe(false);
    stop();
  });

  it('clears the stale flag once a later load finds fresh data', async () => {
    await weatherItem.setValue(cached({ fetchedAt: 0 }));
    mockFetch(() => Promise.reject(new TypeError('Failed to fetch')));
    const { stale, stop } = run();
    await flushPromises();
    expect(stale.value).toBe(true);

    await weatherItem.setValue(cached({ fetchedAt: Date.now() }));
    await unitItem.setValue('metric');
    await unitItem.setValue('imperial');
    await flushPromises();
    expect(stale.value).toBe(false);
    stop();
  });

  it('drops the old place’s weather as soon as the place changes', async () => {
    const watch = vi.spyOn(placeItem, 'watch');
    mockFetch(ok);
    const { weather, status, stop } = run();
    await flushPromises();
    expect(weather.value).not.toBeNull();

    // Call the storage watcher itself: the old city must be gone synchronously, before the
    // reload has read storage, or it flashes while the new city loads.
    mockFetch(() => new Promise(() => {}));
    const paris = { ...lasVegas, name: 'Paris', latitude: 48.85 };
    watch.mock.calls[0]![0](paris, lasVegas);
    expect(weather.value).toBeNull();
    expect(status.value).toBe('loading');
    stop();
  });

  it('keeps the last known daylight while the weather for a new place loads', async () => {
    await weatherItem.setValue(cached({ isDay: false, fetchedAt: Date.now() }));
    mockFetch(() => new Promise(() => {}));
    const { isDay, stop } = run();
    await flushPromises();
    expect(isDay.value).toBe(false);

    await placeItem.setValue({ ...lasVegas, name: 'Paris', latitude: 48.85 });
    await flushPromises();
    expect(isDay.value).toBe(false);
    stop();
  });

  it('clears the old place’s weather while the new place loads', async () => {
    let resolve!: (v: unknown) => void;
    mockFetch(ok);
    const { weather, status, stop } = run();
    await flushPromises();
    expect(weather.value?.place.name).toBe('Las Vegas');

    mockFetch(() => new Promise((r) => (resolve = r)));
    await placeItem.setValue({ ...lasVegas, name: 'Paris', latitude: 48.85 });
    await flushPromises();
    expect(status.value).toBe('loading');
    expect(weather.value).toBeNull();

    resolve({ ok: true, json: async () => forecastResponse });
    await flushPromises();
    expect(weather.value?.place.name).toBe('Paris');
    stop();
  });

  it('shows fetched weather even if saving the cache fails', async () => {
    mockFetch(ok);
    vi.spyOn(weatherItem, 'setValue').mockRejectedValue(new Error('QUOTA_BYTES exceeded'));
    const { status, weather, stop } = run();
    await flushPromises();
    expect(status.value).toBe('ready');
    expect(weather.value?.temperature).toBe(51.3);
    stop();
  });

  it('reports an error instead of spinning forever if storage fails', async () => {
    vi.spyOn(placeItem, 'getValue').mockRejectedValue(new Error('storage broken'));
    const { status, stop } = run();
    await flushPromises();
    expect(status.value).toBe('error');
    stop();
  });

  it('refetches when the unit or place changes in settings', async () => {
    const fetch = mockFetch(ok);
    const { stop } = run();
    await flushPromises();
    await unitItem.setValue('metric');
    await flushPromises();
    await placeItem.setValue({ ...lasVegas, name: 'Elsewhere', latitude: 1 });
    await flushPromises();
    expect(fetch).toHaveBeenCalledTimes(3);
    stop();
  });
});
