<script setup lang="ts">
// `places`: this screen also searches for places (Open-Meteo geocoding, which is based on
// GeoNames and requires saying so) or names the user's location (BigDataCloud).
defineProps<{ places?: boolean }>();
</script>

<template>
  <!-- Open-Meteo asks for a credit link next to the data it supplies (CC BY 4.0), so the
       weather screen carries it too. The geocoding API asks for the GeoNames credit. -->
  <footer class="CreditsFooter">
    Weather by <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>
    <template v-if="places">
      · Location data based on
      <a href="https://www.geonames.org" target="_blank" rel="noopener">GeoNames</a> · places by
      <a href="https://www.bigdatacloud.com" target="_blank" rel="noopener">BigDataCloud</a>
    </template>
  </footer>
</template>

<style scoped>
.CreditsFooter {
  margin-top: auto;
  padding: var(--space--medium) 0;
  font-size: var(--font-size--xSmall);
}
</style>
