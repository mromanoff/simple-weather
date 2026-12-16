<script setup lang="ts">
import { computed, type Component } from 'vue';
import '@/assets/svg-animation.css';

// shortcut: all ~20 icons are bundled eagerly (~150 KB, read from disk by the popup);
// switch to lazy `import.meta.glob` if the set grows a lot.
const icons = import.meta.glob<Component>('./icons/weather/*.vue', {
  eager: true,
  import: 'default',
});

const props = defineProps<{ name: string }>();

const icon = computed(
  () => icons[`./icons/weather/${props.name}.vue`] ?? icons['./icons/weather/cloud.vue'],
);
</script>

<template>
  <!-- Decorative: the condition is also written out as text next to it. -->
  <div class="WeatherIcon" aria-hidden="true">
    <component :is="icon" />
  </div>
</template>
