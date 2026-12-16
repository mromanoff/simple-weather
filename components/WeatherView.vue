<script setup lang="ts">
import { computed } from 'vue';
import type { Weather } from '@/utils/api';
import {
  formatDate,
  formatPressure,
  formatTime,
  formatVisibility,
  formatWindSpeed,
} from '@/utils/format';
import { describeWeather } from '@/utils/weather-codes';
import LoadingSpinner from './LoadingSpinner.vue';
import TemperatureLowHigh from './TemperatureLowHigh.vue';
import DetailIcon from './DetailIcon.vue';
import WeatherIcon from './WeatherIcon.vue';
import WindDirection from './WindDirection.vue';

const props = defineProps<{
  weather: Weather | null;
  status: 'loading' | 'ready' | 'error';
  /** the last refresh failed; the weather shown is older than it should be */
  stale?: boolean;
  refreshing?: boolean;
}>();

defineEmits<{ retry: [] }>();

// Read when the error screen renders, so it reflects the connection at that moment.
const offline = computed(() => props.status === 'error' && navigator.onLine === false);

const view = computed(() => {
  const w = props.weather;
  if (!w) return null;
  const { description, icon } = describeWeather(w.code, w.isDay);
  return {
    date: formatDate(w.time, w.timezone),
    updated: formatTime(w.fetchedAt / 1000, w.timezone),
    city: w.place.name,
    area: [w.place.region, w.place.country].filter(Boolean).join(', '),
    temperature: Math.round(w.temperature),
    symbol: w.unit === 'imperial' ? '°F' : '°C',
    description,
    icon,
    details: [
      { label: 'Humidity', icon: 'humidity', value: `${w.humidity}%` },
      { label: 'Pressure', icon: 'barometer', value: formatPressure(w.pressure, w.unit) },
      { label: 'Visibility', icon: 'mist', value: formatVisibility(w.visibility, w.unit) },
      { label: 'Sunrise', icon: 'sunrise', value: formatTime(w.sunrise, w.timezone) },
      { label: 'Sunset', icon: 'sunset', value: formatTime(w.sunset, w.timezone) },
    ],
    wind: formatWindSpeed(w.windSpeed, w.unit),
  };
});
</script>

<template>
  <LoadingSpinner v-if="status === 'loading' && !view" />

  <div v-else-if="!view" class="WeatherView-error" role="alert">
    <h1 tabindex="-1" class="WeatherView-errorTitle">Weather unavailable</h1>
    <p v-if="offline">You’re offline. Connect to the internet, then try again.</p>
    <p v-else>The weather service didn’t respond. Try again in a moment.</p>
    <button class="WeatherView-retry" type="button" @click="$emit('retry')">Try again</button>
  </div>

  <article v-else class="WeatherView">
    <div class="WeatherView-date">
      {{ view.date }}
      <button
        type="button"
        class="WeatherView-updated"
        :disabled="refreshing"
        aria-label="Refresh weather"
        @click="$emit('retry')"
      >
        {{
          refreshing
            ? 'Updating…'
            : stale
              ? `Couldn’t update · last ${view.updated}`
              : `Updated ${view.updated}`
        }}
      </button>
    </div>

    <header class="WeatherView-location">
      <h1 tabindex="-1" class="WeatherView-city">{{ view.city }}</h1>
      <p class="WeatherView-area">{{ view.area }}</p>
    </header>

    <div class="WeatherView-main">
      <div>
        <p class="WeatherView-temp">
          {{ view.temperature }}<span class="WeatherView-symbol">{{ view.symbol }}</span>
        </p>
        <TemperatureLowHigh :low="weather!.low" :high="weather!.high" />
        <p class="WeatherView-description">{{ view.description }}</p>
      </div>
      <WeatherIcon class="WeatherView-icon" :name="view.icon" />
    </div>

    <hr class="WeatherView-separator" />

    <dl class="WeatherView-details">
      <div class="WeatherView-cell">
        <dt>Wind</dt>
        <dd class="WeatherView-cellIcon"><DetailIcon name="wind" /></dd>
        <dd class="WeatherView-cellValue">
          <WindDirection :degrees="weather!.windDirection" :speed="view.wind" />
        </dd>
      </div>
      <div v-for="row in view.details" :key="row.label" class="WeatherView-cell">
        <dt>{{ row.label }}</dt>
        <dd class="WeatherView-cellIcon"><DetailIcon :name="row.icon" /></dd>
        <dd class="WeatherView-cellValue">{{ row.value }}</dd>
      </div>
    </dl>
  </article>
</template>

<style scoped>
.WeatherView {
  padding: 0 var(--space--large) var(--space--medium);
}

.WeatherView-date {
  position: absolute;
  top: 1.25rem;
  font-size: var(--font-size--small);
}

.WeatherView-updated {
  /* Padding grows the tap target toward 44px without moving the text. */
  margin: -12px 0 -12px var(--space--xSmall);
  padding: 12px var(--space--xSmall);
  font-size: inherit;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.WeatherView-updated:disabled {
  cursor: progress;
  text-decoration: none;
}

.WeatherView-city {
  font-size: var(--font-size--large);
  font-weight: var(--font-weight--medium);
  line-height: 1.75rem;
  /* Long names wrap onto balanced lines; one very long word may break anywhere. */
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.WeatherView-area {
  overflow-wrap: anywhere;
  margin: var(--space--xSmall) 0 var(--space--large);
}

.WeatherView-main {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: var(--space--medium);
}

.WeatherView-temp {
  display: flex;
  align-items: flex-start;
  margin: 0 0 var(--space--small);
  font-size: var(--font-size--display);
  font-weight: var(--font-weight--light);
  line-height: 1;
  letter-spacing: -0.03em;
}

.WeatherView-symbol {
  margin: 0.5rem 0 0 0.25rem;
  font-size: 2rem;
  letter-spacing: 0;
}

.WeatherView-description {
  margin: var(--space--xSmall) 0 0;
}

.WeatherView-icon {
  /* Meteocons draw inside generous padding, so the image overflows its 120px column. */
  width: 170px;
  height: 170px;
  margin: -30px 0 0 -30px;
}

.WeatherView-separator {
  margin: var(--space--xLarge) 0 var(--space--large);
}

.WeatherView-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space--large);
  margin: 0;
}

/* Icon on the left; label above value. */
.WeatherView-cell {
  display: grid;
  grid-template-columns: 32px 1fr;
  column-gap: var(--space--small);
  align-items: center;
}

.WeatherView-cell dt {
  grid-area: 1 / 2;
  font-size: var(--font-size--small);
  line-height: 1.25rem;
}

.WeatherView-cell dd {
  margin: 0;
}

.WeatherView-cellIcon {
  grid-area: 1 / 1 / 3 / 2;
}

.WeatherView-cellIcon :deep(.DetailIcon) {
  width: 32px;
  height: 32px;
  margin: 0;
}

.WeatherView-cellValue {
  grid-area: 2 / 2;
  font-weight: var(--font-weight--medium);
  line-height: 1.5rem;
  white-space: nowrap;
}

.WeatherView-error {
  display: grid;
  place-content: center;
  gap: var(--space--medium);
  height: 100%;
  padding: var(--space--large);
  text-align: center;
}

.WeatherView-errorTitle {
  font-size: var(--font-size--large);
  font-weight: var(--font-weight--medium);
}

.WeatherView-retry {
  justify-self: center;
  min-height: 44px;
  padding: var(--space--small) var(--space--large);
  font-weight: var(--font-weight--medium);
  background: var(--color--tomato);
  border-radius: var(--radius);
}

.WeatherView-retry:hover {
  background: var(--color--tomato-dark);
}
</style>
