<script setup lang="ts">
import { usePlacePicker } from '@/composables/usePlacePicker';
import CreditsFooter from './CreditsFooter.vue';
import InlineError from './InlineError.vue';
import LocateButton from './LocateButton.vue';
import LocationSearch from './LocationSearch.vue';

// Saving the place is all it takes: useWeather watches it and loads the weather.
const { save, error } = usePlacePicker();
</script>

<template>
  <section class="WelcomeView" aria-labelledby="welcome-title">
    <h1 id="welcome-title" tabindex="-1" class="WelcomeView-title">Where’s your weather?</h1>
    <p class="WelcomeView-lead">
      Pick a city once. Its weather appears whenever you click the toolbar icon.
    </p>

    <LocateButton class="WelcomeView-locate button-primary" @found="save">
      <p class="WelcomeView-note">Your location is read only when you press it.</p>
    </LocateButton>
    <InlineError v-if="error">{{ error }}</InlineError>

    <div class="WelcomeView-or" role="separator">or</div>

    <LocationSearch placeholder="Paris, Tokyo…" @select="save" />

    <CreditsFooter />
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
}

.WelcomeView-note {
  margin: var(--space--small) 0 0;
  font-size: var(--font-size--small);
}

.WelcomeView-or {
  display: flex;
  gap: var(--space--medium);
  align-items: center;
  margin: var(--space--large) 0;
  font-size: var(--font-size--small);
}

/* The dashed rule is the one divider; here it runs out from either side of "or". */
.WelcomeView-or::before,
.WelcomeView-or::after {
  flex: 1;
  content: '';
  border-top: 1.5px dashed var(--color--cream-line);
}
</style>
