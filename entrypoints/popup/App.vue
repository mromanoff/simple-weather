<script lang="ts" setup>
import { computed, ref, watchEffect } from 'vue';
import SettingsView from '@/components/SettingsView.vue';
import WeatherView from '@/components/WeatherView.vue';
import WelcomeView from '@/components/WelcomeView.vue';
import ArrowBackIcon from '@/components/icons/ui/ArrowBackIcon.vue';
import SettingsIcon from '@/components/icons/ui/SettingsIcon.vue';
import { useWeather } from '@/composables/useWeather';

const view = ref<'weather' | 'settings'>('weather');
const { weather, status, refresh } = useWeather();

// Day/night backgrounds follow the place's daylight; settings has its own dark theme.
const theme = computed(() => {
  if (view.value === 'settings') return 'settings';
  return weather.value?.isDay === false ? 'night' : 'day';
});
watchEffect(() => document.documentElement.setAttribute('theme', theme.value));
</script>

<template>
  <div class="App">
    <nav class="App-nav" :class="{ 'App-nav--back': view === 'settings' }">
      <button
        v-if="view === 'settings'"
        type="button"
        class="App-navButton"
        aria-label="Back to weather"
        @click="view = 'weather'"
      >
        <ArrowBackIcon />
      </button>
      <button
        v-else-if="status !== 'unset'"
        type="button"
        class="App-navButton"
        aria-label="Settings"
        @click="view = 'settings'"
      >
        <SettingsIcon />
      </button>
    </nav>

    <main class="App-main">
      <Transition name="fade" mode="out-in">
        <!-- First run: no place saved yet, so ask for one before any weather. -->
        <WelcomeView v-if="status === 'unset'" />
        <WeatherView
          v-else-if="view === 'weather'"
          :weather="weather"
          :status="status"
          @retry="refresh"
        />
        <SettingsView v-else @done="view = 'weather'" />
      </Transition>
    </main>

    <!-- Open-Meteo data is CC BY 4.0: keep this credit visible. -->
    <footer class="App-credit">
      Weather data by
      <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>
    </footer>
  </div>
</template>

<style scoped>
.App {
  position: relative;
  display: grid;
  grid-template-rows: 56px 1fr auto;
  height: 100%;
}

.App-nav {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 var(--space--medium);
}

.App-nav--back {
  justify-content: flex-start;
}

.App-navButton {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius);
}

.App-main {
  min-height: 0;
  overflow-y: auto;
}

.App-credit {
  padding: var(--space--small) var(--space--large) var(--space--medium);
  font-size: var(--font-size--xSmall);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
