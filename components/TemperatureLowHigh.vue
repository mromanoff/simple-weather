<script setup lang="ts">
import ExpandLessIcon from './icons/ui/ExpandLessIcon.vue';

defineProps<{ low: number; high: number }>();
</script>

<template>
  <div class="TemperatureLowHigh">
    <span class="TemperatureLowHigh-item">
      <ExpandLessIcon class="TemperatureLowHigh-icon TemperatureLowHigh-icon--low" />
      <span class="visually-hidden">Low</span>
      {{ Math.round(low) }}°
    </span>
    <span class="TemperatureLowHigh-item">
      <ExpandLessIcon class="TemperatureLowHigh-icon" />
      <span class="visually-hidden">High</span>
      {{ Math.round(high) }}°
    </span>
  </div>
</template>

<style scoped>
.TemperatureLowHigh {
  display: flex;
  gap: var(--space--small);
  font-size: var(--font-size--large);
}

.TemperatureLowHigh-item {
  display: flex;
  align-items: center;
}

.TemperatureLowHigh-icon {
  width: 18px;
  opacity: 0.7;
}

.TemperatureLowHigh-icon--low {
  transform: rotate(180deg);
}
</style>
