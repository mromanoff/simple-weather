<!-- Pulsing rings spinner (Sam Herbert's "puff", ported from 2019): two rings half a cycle apart. -->
<template>
  <div class="Spinner" role="status">
    <svg width="66" height="66" viewBox="0 0 44 44" stroke="currentColor" aria-hidden="true">
      <g fill="none" fill-rule="evenodd" stroke-width="2">
        <circle v-for="begin in ['0s', '-0.9s']" :key="begin" cx="22" cy="22" r="1">
          <animate
            attributeName="r"
            :begin="begin"
            dur="1.8s"
            values="1; 20"
            calcMode="spline"
            keySplines="0.165, 0.84, 0.44, 1"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-opacity"
            :begin="begin"
            dur="1.8s"
            values="1; 0"
            calcMode="spline"
            keySplines="0.3, 0.61, 0.355, 1"
            repeatCount="indefinite"
          />
        </circle>
      </g>
    </svg>
    <p class="Spinner-text">Loading weather…</p>
  </div>
</template>

<style scoped>
.Spinner {
  display: flex;
  flex-direction: column;
  gap: var(--space--medium);
  align-items: center;
  justify-content: center;
  height: 100%;
}

.Spinner-text {
  margin: 0;
  font-size: var(--font-size--small);
}
</style>
