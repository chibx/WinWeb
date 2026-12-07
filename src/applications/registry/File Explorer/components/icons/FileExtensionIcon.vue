<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    class="wi"
    viewBox="0 0 20 20"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    stroke-width="1.2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d="M5.5 2.5h6l4 4v10a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Z" />
    <path d="M11.5 2.5v3a1 1 0 0 0 1 1h3" />
    <path d="M7.5 11h5M7.5 14h3" />
  </svg>
</template>

<style scoped>
:where(.wi) {
  color: #1b1b1b;
  --accent: #0067c0;
  --on-accent: #fff;
}

@media (prefers-color-scheme: dark) {
  :where(.wi) {
    color: #fff;
    --accent: #60cdff;
    --on-accent: #0b0b0b;
  }
}
</style>
