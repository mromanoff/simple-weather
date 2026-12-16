<script setup lang="ts">
import { computed } from 'vue';
import { compassDirection, compassWords } from '@/utils/format';

const props = defineProps<{ degrees: number; speed: string }>();

const compass = computed(() => compassDirection(props.degrees));
const words = computed(() => compassWords(props.degrees));
</script>

<template>
  <span class="WindDirection">
    <!-- Points where the wind blows to (downwind); the compass letters give where it comes from. -->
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
    <span class="visually-hidden">from the {{ words }}, {{ speed }}</span>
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
