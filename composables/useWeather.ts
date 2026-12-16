import { onScopeDispose, ref, shallowRef } from 'vue';
import { fetchWeather, type Place, type Weather } from '@/utils/api';
import { placeItem, unitItem, weatherItem } from '@/utils/settings';

// Open-Meteo refreshes current conditions every 15 minutes.
const STALE_AFTER_MS = 15 * 60_000;

const samePlace = (a: Place, b: Place) => a.latitude === b.latitude && a.longitude === b.longitude;

/**
 * Current weather for the saved place and unit. Shows the cached result at once,
 * refetches when it is stale, and reloads whenever settings change.
 */
export function useWeather() {
  const weather = shallowRef<Weather | null>(null);
  const status = ref<'loading' | 'ready' | 'error'>('loading');
  let controller: AbortController | undefined;

  async function load(force = false) {
    controller?.abort();
    const { signal } = (controller = new AbortController());

    const [place, unit, cached] = await Promise.all([
      placeItem.getValue(),
      unitItem.getValue(),
      weatherItem.getValue(),
    ]);
    const usable = cached && cached.unit === unit && samePlace(cached.place, place) ? cached : null;

    if (usable) {
      weather.value = usable;
      status.value = 'ready';
      if (!force && Date.now() - usable.fetchedAt < STALE_AFTER_MS) return;
    } else {
      status.value = 'loading';
    }

    try {
      const fresh = await fetchWeather(place, unit, signal);
      await weatherItem.setValue(fresh);
      weather.value = fresh;
      status.value = 'ready';
    } catch {
      if (signal.aborted) return;
      // A failed refresh keeps the stale result on screen; with nothing to show, it's an error.
      if (!usable) {
        weather.value = null;
        status.value = 'error';
      }
    }
  }

  const unwatchers = [placeItem.watch(() => load()), unitItem.watch(() => load())];
  onScopeDispose(() => {
    unwatchers.forEach((unwatch) => unwatch());
    controller?.abort();
  });

  load();
  return { weather, status, refresh: () => load(true) };
}
