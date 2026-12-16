import { onScopeDispose, ref, shallowRef } from 'vue';
import { fetchWeather, type Place, type Weather } from '@/utils/api';
import { placeItem, unitItem, weatherItem } from '@/utils/settings';

// Open-Meteo refreshes current conditions every 15 minutes.
const STALE_AFTER_MS = 15 * 60_000;

const samePlace = (a: Place, b: Place) => a.latitude === b.latitude && a.longitude === b.longitude;

/**
 * Current weather for the saved place and unit (status `unset` until a place is saved). Shows the cached result at once,
 * refetches when it is stale, and reloads whenever settings change.
 */
export function useWeather() {
  const weather = shallowRef<Weather | null>(null);
  const status = ref<'loading' | 'ready' | 'error' | 'unset'>('loading');
  // `stale`: the last refresh failed, so the result on screen is older than it should be.
  const stale = ref(false);
  const refreshing = ref(false);
  let controller: AbortController | undefined;

  async function load(force = false) {
    controller?.abort();
    const { signal } = (controller = new AbortController());
    let usable: Weather | null = null;
    refreshing.value = false;
    stale.value = false;

    try {
      const [place, unit, cached] = await Promise.all([
        placeItem.getValue(),
        unitItem.getValue(),
        weatherItem.getValue(),
      ]);
      if (signal.aborted) return;
      // No place chosen yet: nothing to fetch until the user picks one.
      if (!place) {
        weather.value = null;
        status.value = 'unset';
        return;
      }
      usable = cached && cached.unit === unit && samePlace(cached.place, place) ? cached : null;

      if (usable) {
        weather.value = usable;
        status.value = 'ready';
        const age = Date.now() - usable.fetchedAt;
        if (!force && age >= 0 && age < STALE_AFTER_MS) return;
      } else {
        // Don't leave another place's (or unit's) weather on screen while loading.
        weather.value = null;
        status.value = 'loading';
      }

      refreshing.value = true;
      const fresh = await fetchWeather(place, unit, signal);
      if (signal.aborted) return;
      weather.value = fresh;
      stale.value = false;
      refreshing.value = false;
      status.value = 'ready';
      // The cache only speeds up the next open; failing to write it shouldn't fail this load.
      weatherItem.setValue(fresh).catch(() => {});
    } catch {
      if (signal.aborted) return;
      refreshing.value = false;
      // A failed refresh keeps the stale result on screen; with nothing to show, it's an error.
      if (usable) stale.value = true;
      else {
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
  return { weather, status, stale, refreshing, refresh: () => load(true) };
}
