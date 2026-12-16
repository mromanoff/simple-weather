import { onScopeDispose, ref } from 'vue';
import type { Place } from '@/utils/api';
import { getCurrentPlace } from '@/utils/location';

/** "Use my location": looks up the user's place and hands it to `onFound`. */
export function useMyLocation(onFound: (place: Place) => void | Promise<void>) {
  const locating = ref(false);
  const error = ref('');
  // A lookup can take seconds; if the screen goes away meanwhile, drop its result.
  let disposed = false;
  onScopeDispose(() => (disposed = true));

  async function locate() {
    locating.value = true;
    error.value = '';
    try {
      // The lookup's errors are already worded for the user.
      const here = await getCurrentPlace().catch((e: Error) => void (error.value = e.message));
      if (here && !disposed) await onFound(here);
    } catch {
      error.value = 'Couldn’t save your location. Try again.';
    } finally {
      locating.value = false;
    }
  }

  return { locating, error, locate };
}
