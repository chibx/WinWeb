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
    xmlns:c2pa="http://c2pa.org/manifest"
  >
    <defs>
      <mask id="wi-icb-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="20">
        <rect width="20" height="20" fill="#fff" stroke="none" />
        <rect x="8" y="8" width="11" height="11" rx="2.6" fill="#000" stroke="none" />
      </mask>
    </defs>
    <path
      mask="url(#wi-icb-cut)"
      d="M2.5 5.5A1.5 1.5 0 0 1 4 4h3.2l1.6 1.8H16A1.5 1.5 0 0 1 17.5 7.3V14A1.5 1.5 0 0 1 16 15.5H4A1.5 1.5 0 0 1 2.5 14Z"
    />
    <rect x="9.5" y="9.5" width="8" height="8" rx="1.6" style="fill: var(--accent, #0067c0); stroke: none" />
    <path d="M11.5 13.6l1.5 1.5 3-3.3" style="stroke: var(--on-accent, #fff)" />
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
