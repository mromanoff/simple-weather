<script setup lang="ts">
import { useMyLocation } from '@/composables/useMyLocation';
import type { Place } from '@/utils/api';
import InlineError from './InlineError.vue';

// The button and its error are siblings in the parent's layout, so a class given to this
// component styles the button; the slot sits between them (e.g. a privacy note).
defineOptions({ inheritAttrs: false });
const emit = defineEmits<{ found: [place: Place] }>();

const { locating, error, locate } = useMyLocation((place) => emit('found', place));
</script>

<template>
  <button v-bind="$attrs" type="button" :disabled="locating" :aria-busy="locating" @click="locate">
    {{ locating ? 'Finding your location…' : 'Use my location' }}
  </button>
  <slot />
  <InlineError v-if="error">{{ error }}</InlineError>
</template>
