<script setup lang="ts">
defineProps<{
  condition: boolean;
}>();
</script>

<template>
  <span :class="[condition ? '' : 'invisible']" class="rounded-full bg-[#41415ebb] p-0.5 dark:bg-[#eeeeee]"></span>
</template>

<style scoped></style>
