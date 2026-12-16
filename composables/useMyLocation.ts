import { onScopeDispose, ref } from 'vue';
import type { Place } from '@/utils/api';
import { getCurrentPlace } from '@/utils/location';

/** "Use my location": looks up the user's place and hands it to `onFound`. */
export function useMyLocation(onFound: (place: Place) => void) {
  const locating = ref(false);
  const error = ref('');
  // A lookup can take seconds; if the screen goes away meanwhile, drop its result.
  let disposed = false;
  onScopeDispose(() => (disposed = true));

  async function locate() {
    locating.value = true;
    error.value = '';
    try {
      const here = await getCurrentPlace();
      if (!disposed) onFound(here);
    } catch (e) {
      error.value = (e as Error).message; // already worded for the user
    } finally {
      locating.value = false;
    }
  }

  return { locating, error, locate };
}
