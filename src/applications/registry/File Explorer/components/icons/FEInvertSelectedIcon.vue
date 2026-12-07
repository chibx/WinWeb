<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <!-- Top-left: empty -->
    <rect x="4" y="4" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5" />
    <!-- Top-right: blue -->
    <rect x="18" y="4" width="10" height="10" rx="1.5" fill="#3B9FE8" />
    <!-- Bottom-left: blue -->
    <rect x="4" y="18" width="10" height="10" rx="1.5" fill="#3B9FE8" />
    <!-- Bottom-right: blue -->
    <rect x="18" y="18" width="10" height="10" rx="1.5" fill="#3B9FE8" />
    <!-- Dashed border around bottom-right area -->
    <rect
      x="14"
      y="14"
      width="16"
      height="16"
      rx="2"
      fill="none"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-dasharray="3 2"
    />
  </svg>
</template>

<style scoped></style>
