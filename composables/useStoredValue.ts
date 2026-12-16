import { computed, onScopeDispose, ref, type Ref } from 'vue';
import type { WxtStorageItem } from 'wxt/utils/storage';

/** A writable ref kept in sync with a storage item (both ways). */
export function useStoredValue<T>(item: WxtStorageItem<T, Record<string, never>>) {
  const value = ref(item.fallback) as Ref<T>;
  item.getValue().then((stored) => (value.value = stored));
  onScopeDispose(item.watch((stored) => (value.value = stored)));

  return computed({
    get: () => value.value,
    set: (next: T) => {
      value.value = next;
      item.setValue(next);
    },
  });
}
