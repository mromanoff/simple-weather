<script setup lang="ts">
import { computed, type Component } from 'vue';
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
import WeatherIcon from './WeatherIcon.vue';
import WindDirection from './WindDirection.vue';
import HumidityIcon from './icons/ui/HumidityIcon.vue';
import PressureIcon from './icons/ui/PressureIcon.vue';
import SunriseIcon from './icons/ui/SunriseIcon.vue';
import SunsetIcon from './icons/ui/SunsetIcon.vue';
import VisibilityIcon from './icons/ui/VisibilityIcon.vue';
import WindIcon from './icons/ui/WindIcon.vue';

const props = defineProps<{
  weather: Weather | null;
  status: 'loading' | 'ready' | 'error';
}>();

defineEmits<{ retry: [] }>();

const view = computed(() => {
  const w = props.weather;
  if (!w) return null;
  const { description, icon } = describeWeather(w.code, w.isDay);
  return {
    date: formatDate(w.time, w.timezone),
    city: w.place.name,
    area: [w.place.region, w.place.country].filter(Boolean).join(', '),
    temperature: Math.round(w.temperature),
    symbol: w.unit === 'imperial' ? '°F' : '°C',
    description,
    icon,
    details: [
      { label: 'Humidity', icon: HumidityIcon, value: `${w.humidity}%` },
      { label: 'Pressure', icon: PressureIcon, value: formatPressure(w.pressure, w.unit) },
      { label: 'Visibility', icon: VisibilityIcon, value: formatVisibility(w.visibility, w.unit) },
      { label: 'Sunrise', icon: SunriseIcon, value: formatTime(w.sunrise, w.timezone) },
      { label: 'Sunset', icon: SunsetIcon, value: formatTime(w.sunset, w.timezone) },
    ] satisfies { label: string; icon: Component; value: string }[],
    wind: formatWindSpeed(w.windSpeed, w.unit),
  };
});
</script>

<template>
  <LoadingSpinner v-if="status === 'loading' && !view" />

  <div v-else-if="!view" class="WeatherView-error" role="alert">
    <h1 class="WeatherView-errorTitle">Weather unavailable</h1>
    <p>Couldn’t load the weather. Check your connection and try again.</p>
    <button class="WeatherView-retry" type="button" @click="$emit('retry')">Try again</button>
  </div>

  <article v-else class="WeatherView">
    <p class="WeatherView-date">{{ view.date }}</p>

    <header class="WeatherView-location">
      <h1 class="WeatherView-city">{{ view.city }}</h1>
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
      <div class="WeatherView-row">
        <dt>Wind</dt>
        <dd class="WeatherView-rowIcon"><WindIcon /></dd>
        <dd><WindDirection :degrees="weather!.windDirection" :speed="view.wind" /></dd>
      </div>
      <div v-for="row in view.details" :key="row.label" class="WeatherView-row">
        <dt>{{ row.label }}</dt>
        <dd class="WeatherView-rowIcon"><component :is="row.icon" /></dd>
        <dd>{{ row.value }}</dd>
      </div>
    </dl>
  </article>
</template>

<style scoped>
.WeatherView {
  padding: 0 var(--space--large);
}

.WeatherView-date {
  position: absolute;
  top: 1rem;
  margin: 0;
  font-size: var(--font-size--small);
}

.WeatherView-city {
  font-size: var(--font-size--xLarge);
  font-weight: var(--font-weight--normal);
}

.WeatherView-area {
  margin: 0 0 var(--space--large);
  font-size: var(--font-size--large);
  font-weight: var(--font-weight--light);
}

.WeatherView-main {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: var(--space--medium);
}

.WeatherView-temp {
  display: flex;
  align-items: flex-start;
  margin: 0;
  font-size: 4rem;
  line-height: 1;
}

.WeatherView-symbol {
  margin-top: 6px;
  font-size: 2rem;
}

.WeatherView-description {
  margin: var(--space--medium) 0 0;
}

.WeatherView-icon {
  position: relative;
}

.WeatherView-icon :deep(svg) {
  position: absolute;
  top: -24px;
  left: -38px;
  width: 180px;
  height: 180px;
}

.WeatherView-separator {
  margin: var(--space--medium) calc(var(--space--large) * -1);
  color: var(--color--blue300);
}

.WeatherView-details {
  margin: 0;
}

.WeatherView-row {
  display: grid;
  grid-template-columns: 1fr 42px 1.3fr;
  gap: var(--space--small);
  align-items: center;
  min-height: 24px;
  margin-bottom: var(--space--small);
}

.WeatherView-row dd {
  margin: 0;
  text-align: right;
}

.WeatherView-row .WeatherView-rowIcon {
  text-align: center;
  opacity: 0.7;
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
  font-size: var(--font-size--xLarge);
  font-weight: var(--font-weight--normal);
}

.WeatherView-retry {
  justify-self: center;
  padding: var(--space--small) var(--space--large);
  background: var(--color--blue700);
  border-radius: 4px;
}
</style>
