<script lang="ts" setup>
import { formatDate, useEventListener, useNow } from "@vueuse/core";
import { computed } from "vue";

import { showLoginForm } from "@/utils/utils";

const now = useNow();
const time = computed(() => formatDate(now.value, "HH:mm"));
const dateStr = computed(() => formatDate(now.value, "dddd, MMM DD YYYY"));

useEventListener("keydown", (e) => {
  if (e.code === "Space" || e.key === "Enter") {
    showLoginForm.value = true;
  }
});
</script>

<template>
  <div class="gothic-a1 flex h-full flex-col items-center gap-2.5 pt-10 text-white">
    <div class="text-9xl font-bold">{{ time }}</div>
    <div class="roboto text-2xl tracking-widest">{{ dateStr }}</div>
  </div>
</template>

<style scoped></style>
