<script setup lang="ts">
import type { Unit } from '@/utils/format';

const unit = defineModel<Unit>({ required: true });

const options: { value: Unit; label: string; name: string }[] = [
  { value: 'metric', label: 'C°', name: 'Celsius' },
  { value: 'imperial', label: 'F°', name: 'Fahrenheit' },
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
  padding: var(--space--xLarge);
  background: var(--color--grey800);
}

.UnitSelector-button {
  height: 44px;
  background: var(--color--grey700);
  border-radius: 4px;
  letter-spacing: 0.09em;
}

.UnitSelector-button--active {
  background: var(--color--blue700);
}
</style>
