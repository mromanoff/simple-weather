<script setup lang="ts">
import { useMyLocation } from '@/composables/useMyLocation';
import type { Place } from '@/utils/api';
import { placeItem } from '@/utils/settings';
import LocationSearch from './LocationSearch.vue';

// Saving the place is all it takes: useWeather watches it and loads the weather.
const choose = (place: Place) => placeItem.setValue(place);
const { locating, error, locate } = useMyLocation(choose);
</script>

<template>
  <section class="WelcomeView" aria-labelledby="welcome-title">
    <h1 id="welcome-title" class="WelcomeView-title">Where’s your weather?</h1>
    <p class="WelcomeView-lead">
      Pick a city once. Its weather appears whenever you click the toolbar icon.
    </p>

    <button
      type="button"
      class="WelcomeView-locate"
      :disabled="locating"
      :aria-busy="locating"
      @click="locate"
    >
      {{ locating ? 'Finding your location…' : 'Use my location' }}
    </button>
    <p class="WelcomeView-note">Your location is read only when you press it.</p>
    <p v-if="error" class="WelcomeView-error" role="alert">{{ error }}</p>

    <hr class="WelcomeView-or" />

    <LocationSearch placeholder="Paris, Tokyo…" @select="choose" />

    <footer class="WelcomeView-footer">
      Location names by
      <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener">BigDataCloud</a>
    </footer>
  </section>
</template>

<style scoped>
.WelcomeView {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--space--small) var(--space--large) 0;
}

.WelcomeView-title {
  font-size: var(--font-size--large);
  font-weight: var(--font-weight--medium);
  line-height: 1.75rem;
}

.WelcomeView-lead {
  margin: var(--space--small) 0 var(--space--large);
}

.WelcomeView-locate {
  min-height: 48px;
  padding: var(--space--small) var(--space--large);
  font-weight: var(--font-weight--medium);
  background: var(--color--tomato);
  border-radius: var(--radius);
}

.WelcomeView-locate:hover {
  background: var(--color--tomato-dark);
}

.WelcomeView-locate:disabled {
  cursor: progress;
}

.WelcomeView-note,
.WelcomeView-error {
  margin: var(--space--small) 0 0;
  font-size: var(--font-size--small);
}

/* Coral fails contrast over the photo, so errors stay cream and lean on weight. */
.WelcomeView-error {
  font-weight: var(--font-weight--medium);
}

.WelcomeView-or {
  width: 100%;
  margin: var(--space--large) 0;
}

.WelcomeView-footer {
  margin-top: auto;
  font-size: var(--font-size--xSmall);
}
</style>
