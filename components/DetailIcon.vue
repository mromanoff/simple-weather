<script setup lang="ts">
import { computed } from 'vue';
import { maskSrc } from '@/utils/meteocons';

const props = defineProps<{ name: string }>();

const style = computed(() => ({ '--icon': `url("${maskSrc(props.name)}")` }));
</script>

<template>
  <!-- Decorative: the row's label is written out next to it. Still, in the text colour. -->
  <span class="DetailIcon" :style="style" aria-hidden="true" />
</template>

<style scoped>
.DetailIcon {
  display: block;
  width: 44px;
  height: 44px;
  margin: -10px auto;
  background-color: currentColor;
  mask: var(--icon) center / contain no-repeat luminance;
}
</style>
