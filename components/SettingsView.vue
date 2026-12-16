<script setup lang="ts">
import { computed } from 'vue';
import { usePlacePicker } from '@/composables/usePlacePicker';
import { useStoredValue } from '@/composables/useStoredValue';
import { placeItem, unitItem } from '@/utils/settings';
import CreditsFooter from './CreditsFooter.vue';
import InlineError from './InlineError.vue';
import LocateButton from './LocateButton.vue';
import LocationSearch from './LocationSearch.vue';
import UnitSelector from './UnitSelector.vue';

const emit = defineEmits<{ done: [] }>();

const unit = useStoredValue(unitItem);
const place = useStoredValue(placeItem);
const placeLabel = computed(() =>
  place.value ? [place.value.name, place.value.country].filter(Boolean).join(', ') : '',
);

// Picking a place takes the user straight back to its weather. The write finishes first, so
// useWeather has already dropped the old city's weather when the weather screen returns.
const { save, error } = usePlacePicker(() => emit('done'));
</script>

<template>
  <section class="SettingsView" aria-labelledby="settings-title">
    <h1 id="settings-title" tabindex="-1" class="SettingsView-title">Settings</h1>

    <UnitSelector v-model="unit" class="SettingsView-units" />

    <LocationSearch :placeholder="placeLabel" @select="save" />

    <LocateButton class="SettingsView-locate" @found="save" />
    <InlineError v-if="error">{{ error }}</InlineError>

    <CreditsFooter />
  </section>
</template>

<style scoped>
.SettingsView {
  /* Coral reads well on the navy ground; elsewhere errors stay cream. */
  --error-color: var(--color--coral);
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0 var(--space--large);
}

.SettingsView-title {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: var(--layout--nav);
  font-size: var(--font-size--small);
  font-weight: var(--font-weight--medium);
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
  opacity: 0.7;
}
</style>
