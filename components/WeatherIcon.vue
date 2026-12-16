<script setup lang="ts">
import { ref, watch } from 'vue';
import { iconSrc } from '@/utils/meteocons';

const props = defineProps<{ name: string }>();

// shortcut: read once; the popup is short-lived, so a live change of the OS setting
// applies the next time it opens.
const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// The icon loads on demand; until then (a few ms from the package) the sized <img> is blank,
// and a name change keeps the old icon showing until the new one is ready.
const src = ref<string>();
watch(
  () => props.name,
  async (name) => {
    const loaded = await iconSrc(name, still);
    if (name === props.name) src.value = loaded;
  },
  { immediate: true },
);
</script>

<template>
  <!-- Decorative: the condition or label is always written out as text next to it. -->
  <img class="WeatherIcon" :src alt="" />
</template>
