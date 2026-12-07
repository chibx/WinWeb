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
    <rect x="2.5" y="3.5" width="15" height="13" rx="2" />
    <path d="M8 3.5v13" />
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
