<script setup lang="ts">
import { computed, onScopeDispose, ref } from 'vue';
import { useStoredValue } from '@/composables/useStoredValue';
import type { Place } from '@/utils/api';
import { getCurrentPlace } from '@/utils/location';
import { placeItem, unitItem } from '@/utils/settings';
import LocationSearch from './LocationSearch.vue';
import UnitSelector from './UnitSelector.vue';

const emit = defineEmits<{ done: [] }>();

const unit = useStoredValue(unitItem);
const place = useStoredValue(placeItem);
const placeLabel = computed(() =>
  [place.value.name, place.value.country].filter(Boolean).join(', '),
);

const locating = ref(false);
const locationError = ref('');
// A location lookup can take seconds; if the user leaves Settings, drop its result.
let disposed = false;
onScopeDispose(() => (disposed = true));

// Picking a place takes the user straight back to its weather.
function select(next: Place) {
  place.value = next;
  emit('done');
}

async function useMyLocation() {
  locating.value = true;
  locationError.value = '';
  try {
    const here = await getCurrentPlace();
    if (!disposed) select(here);
  } catch (error) {
    locationError.value = (error as Error).message;
  } finally {
    locating.value = false;
  }
}
</script>

<template>
  <section class="SettingsView" aria-labelledby="settings-title">
    <h1 id="settings-title" class="SettingsView-title">Settings</h1>

    <UnitSelector v-model="unit" class="SettingsView-units" />

    <LocationSearch :placeholder="placeLabel" @select="select" />

    <button
      type="button"
      class="SettingsView-locate"
      :disabled="locating"
      :aria-busy="locating"
      @click="useMyLocation"
    >
      {{ locating ? 'Finding your location…' : 'Use my location' }}
    </button>
    <p v-if="locationError" class="SettingsView-error" role="alert">{{ locationError }}</p>

    <footer class="SettingsView-footer">
      Location names by
      <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener">BigDataCloud</a>
    </footer>
  </section>
</template>

<style scoped>
.SettingsView {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0 var(--space--large);
}

.SettingsView-title {
  position: absolute;
  top: 1.25rem;
  left: 0;
  width: 100%;
  font-size: var(--font-size--small);
  font-weight: var(--font-weight--medium);
  text-align: center;
  pointer-events: none;
}

.SettingsView-units {
  margin-bottom: var(--space--large);
}

.SettingsView-locate {
  align-self: flex-start;
  margin-top: var(--space--small);
  min-height: 44px;
  padding: var(--space--small) 0;
  font-weight: var(--font-weight--medium);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.SettingsView-locate:disabled {
  cursor: progress;
  opacity: 0.7;
}

.SettingsView-error {
  margin: var(--space--small) 0 0;
  color: var(--color--coral);
  font-size: var(--font-size--small);
}

.SettingsView-footer {
  margin-top: auto;
  font-size: var(--font-size--xSmall);
}
</style>
