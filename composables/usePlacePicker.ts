import { ref } from 'vue';
import type { Place } from '@/utils/api';
import { placeItem } from '@/utils/settings';

/**
 * Saves the chosen place (from search or "Use my location"). useWeather watches it and loads
 * the weather; `onSaved` runs only once the write has finished, and a failed write sets `error`.
 */
export function usePlacePicker(onSaved?: () => void) {
  const error = ref('');

  async function save(place: Place) {
    error.value = '';
    try {
      await placeItem.setValue(place);
    } catch {
      error.value = 'Couldn’t save your city. Try again.';
      return;
    }
    onSaved?.();
  }

  return { save, error };
}
