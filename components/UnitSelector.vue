<script setup lang="ts">
import { useId } from 'vue';
import type { Unit } from '@/utils/format';

const unit = defineModel<Unit>({ required: true });
const labelId = useId();

const options: { value: Unit; label: string; name: string }[] = [
  { value: 'metric', label: '°C', name: 'Celsius' },
  { value: 'imperial', label: '°F', name: 'Fahrenheit' },
];
</script>

<template>
  <div role="group" :aria-labelledby="labelId">
    <span :id="labelId" class="field-label">Temperature</span>
    <div class="UnitSelector">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="UnitSelector-button"
        :class="{ 'UnitSelector-button--active': unit === option.value }"
        :aria-pressed="unit === option.value"
        :aria-label="`${option.label} ${option.name}`"
        @click="unit = option.value"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.UnitSelector {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space--small);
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
