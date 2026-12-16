<script setup lang="ts">
import { computed } from 'vue';
import { compassDirection } from '@/utils/format';

const props = defineProps<{ degrees: number; speed: string }>();

const compass = computed(() => compassDirection(props.degrees));
</script>

<template>
  <span class="WindDirection">
    <!-- The arrow points up at 0° and turns with the reported direction, as in 2019. -->
    <svg
      class="WindDirection-arrow"
      :style="{ transform: `rotate(${degrees - 90}deg)` }"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22,12L18,8V11H3V13H18V16L22,12Z" />
    </svg>
    {{ compass }} {{ speed }}
  </span>
</template>

<style scoped>
.WindDirection {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space--xSmall);
  white-space: nowrap;
}
</style>
