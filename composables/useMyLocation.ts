import { onScopeDispose, ref } from 'vue';
import type { Place } from '@/utils/api';
import { getCurrentPlace } from '@/utils/location';

/** "Use my location": looks up the user's place and hands it to `onFound`. */
export function useMyLocation(onFound: (place: Place) => void) {
  const locating = ref(false);
  const error = ref('');
  // A lookup can take seconds; if the screen goes away meanwhile, cancel it and drop its result.
  const controller = new AbortController();
  const { signal } = controller;
  onScopeDispose(() => controller.abort());

  async function locate() {
    locating.value = true;
    error.value = '';
    try {
      const here = await getCurrentPlace(signal);
      if (!signal.aborted) onFound(here);
    } catch (e) {
      error.value = (e as Error).message; // already worded for the user
    } finally {
      locating.value = false;
    }
  }

  return { locating, error, locate };
}
