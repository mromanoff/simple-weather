<script setup lang="ts">
// `places`: this screen also searches for places (Open-Meteo geocoding, which is based on
// GeoNames and requires saying so). BigDataCloud, which names the user's location, asks for no
// credit and bars use of its name, so it is disclosed in PRIVACY.md only.
defineProps<{ places?: boolean }>();
</script>

<template>
  <!-- Open-Meteo asks for a credit link next to the data it supplies (CC BY 4.0), so the
       weather screen carries it too. The geocoding API asks for the GeoNames credit. -->
  <footer class="CreditsFooter">
    <span>
      Weather by <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>
    </span>
    <span v-if="places">
      Location data based on
      <a href="https://www.geonames.org" target="_blank" rel="noopener">GeoNames</a>
    </span>
  </footer>
</template>

<style scoped>
.CreditsFooter {
  margin-top: auto;
  padding: var(--space--medium) 0;
  font-size: var(--font-size--xSmall);
}

/* One credit per line, so a long one never strands a word. */
.CreditsFooter > span {
  display: block;
}
</style>
