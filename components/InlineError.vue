<template>
  <!-- The icon means an error is readable without relying on colour or weight alone. -->
  <p class="InlineError" role="alert">
    <svg
      class="InlineError-icon"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      height="16"
      viewBox="0 0 24 24"
      width="16"
      fill="currentColor"
    >
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z" />
    </svg>
    <span><slot /></span>
  </p>
</template>

<style scoped>
.InlineError {
  display: flex;
  gap: var(--space--small);
  align-items: flex-start;
  margin: var(--space--small) 0 0;
  color: var(--error-color, inherit);
  font-size: var(--font-size--small);
  font-weight: var(--font-weight--medium);
}

.InlineError-icon {
  flex: none;
  /* Aligns the 16px icon to the first line of 14px text. */
  margin-top: 0.2rem;
}
</style>
