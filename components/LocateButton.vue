<script setup lang="ts">
import { useMyLocation } from '@/composables/useMyLocation';
import type { Place } from '@/utils/api';
import InlineError from './InlineError.vue';

// The button, the slot (e.g. a privacy note) and the error are siblings in the parent's layout.
// The look comes from `variant` and lives here: a parent's scoped CSS can't reach a button
// inside a component with several root elements.
withDefaults(defineProps<{ variant?: 'primary' | 'link' }>(), { variant: 'link' });
const emit = defineEmits<{ found: [place: Place] }>();

const { locating, error, locate } = useMyLocation((place) => emit('found', place));
</script>

<template>
  <button
    type="button"
    :class="variant === 'primary' ? 'LocateButton--primary button-primary' : 'LocateButton--link'"
    :disabled="locating"
    :aria-busy="locating"
    @click="locate"
  >
    {{ locating ? 'Finding your location…' : 'Use my location' }}
  </button>
  <slot />
  <InlineError v-if="error">{{ error }}</InlineError>
</template>

<style scoped>
/* First run: the one filled action on the screen. */
.LocateButton--primary {
  min-height: 48px;
}

/* Settings: a quiet text action under the search field. */
.LocateButton--link {
  align-self: flex-start;
  margin-top: var(--space--small);
  min-height: 44px;
  padding: var(--space--small) 0;
  font-weight: var(--font-weight--medium);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.LocateButton--link:disabled {
  opacity: 0.7;
}
</style>
