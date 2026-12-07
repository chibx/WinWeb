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
    <path d="M5.5 3v5M3.5 6.5l2 2 2-2" />
    <path d="M5.5 17v-5M3.5 13.5l2-2 2 2" />
    <path d="M3 10h5" />
    <path d="M10.5 5.5H17M10.5 10H17M10.5 14.5H17" />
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
