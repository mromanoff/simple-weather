<script setup lang="ts">
import { computed } from 'vue';
import { iconSrc } from '@/utils/meteocons';

const props = defineProps<{ name: string }>();

// shortcut: read once; the popup is short-lived, so a live change of the OS setting
// applies the next time it opens.
const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const src = computed(() => iconSrc(props.name, still));
</script>

<template>
  <!-- Decorative: the condition or label is always written out as text next to it. -->
  <img class="WeatherIcon" :src="src" alt="" />
</template>
