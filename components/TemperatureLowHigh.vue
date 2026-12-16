<script setup lang="ts">
defineProps<{ low: number; high: number }>();
</script>

<template>
  <p class="TemperatureLowHigh">
    <span>{{ Math.round(low) }}° low</span>
    <span aria-hidden="true">·</span>
    <span>{{ Math.round(high) }}° high</span>
  </p>
</template>

<style scoped>
.TemperatureLowHigh {
  display: flex;
  gap: var(--space--small);
  margin: 0;
  color: var(--color--sun);
  font-weight: var(--font-weight--medium);
}
</style>
