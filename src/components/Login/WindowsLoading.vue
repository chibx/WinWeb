<script lang="ts" setup>
import LoginLockScreen from "@/components/Login/LockScreen.vue";
import { showLoginForm } from "@/utils/utils";

import { LazyLoginWindowsForm } from "../lazy";

defineProps<{ disableBlur?: boolean }>();
</script>

<template>
  <div class="fixed z-[0] h-full">
    <div
      class="blur-transition fixed z-[1] h-full w-full overflow-hidden"
      :style="!disableBlur ? { backdropFilter: 'blur(20px)' } : null"></div>
    <img src="/backgrounds/windows_11_logo.webp" class="fixed h-full w-full object-cover" alt="background" />
  </div>

  <div class="relative h-full w-full">
    <Transition name="fade">
      <div
        v-if="!showLoginForm"
        class="absolute z-[2] flex h-full w-full flex-col items-center justify-center gap-4 select-none">
        <LoginLockScreen />
      </div>
      <div v-else class="absolute flex h-full w-full justify-center">
        <LazyLoginWindowsForm />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.blur-transition {
  transition: 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}
</style>
