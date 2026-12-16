<script setup lang="ts">
import type { Unit } from '@/utils/format';

const unit = defineModel<Unit>({ required: true });

const options: { value: Unit; label: string; name: string }[] = [
  { value: 'metric', label: '°C', name: 'Celsius' },
  { value: 'imperial', label: '°F', name: 'Fahrenheit' },
];
</script>

<template>
  <div class="UnitSelector" role="group" aria-label="Temperature unit">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="UnitSelector-button"
      :class="{ 'UnitSelector-button--active': unit === option.value }"
      :aria-pressed="unit === option.value"
      :aria-label="option.name"
      @click="unit = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.UnitSelector {
  display: grid;
  grid-template-columns: 100px 100px;
  gap: var(--space--medium);
  justify-content: center;
  padding: var(--space--large);
  background: var(--color--navy-raised);
  border-radius: var(--radius);
}

.UnitSelector-button {
  height: 44px;
  font-weight: var(--font-weight--medium);
  border: 1.5px solid var(--color--navy-line);
  border-radius: var(--radius);
}

.UnitSelector-button:hover {
  border-color: var(--color--cream);
}

.UnitSelector-button--active {
  background: var(--color--tomato);
  border-color: var(--color--tomato);
}
</style>
