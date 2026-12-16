<script setup lang="ts">
import { computed } from 'vue';
import { compassDirection, compassWords } from '@/utils/format';

const props = defineProps<{ degrees: number; speed: string }>();

const compass = computed(() => compassDirection(props.degrees));
const words = computed(() => compassWords(props.degrees));
</script>

<template>
  <span class="WindDirection">
    <!-- Wind convention (see DESIGN.md "Wind direction"): `degrees` is where the wind comes FROM,
         as meteorology and Open-Meteo define it, and the row is labelled "Wind from". The arrow
         points the way the wind is going, so it is turned a half circle from the source. The
         base arrow points east (bearing 90°), hence + 90 to turn it to bearing degrees + 180. -->
    <svg
      class="WindDirection-arrow"
      :style="{ transform: `rotate(${degrees + 90}deg)` }"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22,12L18,8V11H3V13H18V16L22,12Z" />
    </svg>
    <span aria-hidden="true">{{ compass }} {{ speed }}</span>
    <span class="visually-hidden">{{ words }}, {{ speed }}</span>
  </span>
</template>

<style scoped>
.WindDirection {
  display: flex;
  align-items: center;
  gap: var(--space--xSmall);
  white-space: nowrap;
}
</style>
