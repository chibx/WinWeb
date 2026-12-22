<script setup lang="ts">
import { inject } from "vue";

import { Separator } from "@/components/ui/separator";
import { useUser } from "@/stores/user";

import { getPinnedIcon, pathToBits, PINNED_LOCATIONS_KEY } from "../utils";

const pinnedLocations = inject(PINNED_LOCATIONS_KEY)!;
const user = useUser();
</script>

<template>
  <div class="fe-left pt-3 text-gray-950 dark:text-white">
    <div class="mb-3 flex w-full cursor-pointer gap-2.5 p-2.5 hover:bg-[#eeeeee] dark:hover:bg-[#41415ebb]">
      <img src="/icons/home.svg" />
      <span>Home</span>
    </div>
    <Separator class="bg-[#b0b0b0bb] dark:bg-[#6d6d6dbb]" />
    <div class="mb-3 w-full">
      <div
        v-for="{ name, fullPath } in pinnedLocations"
        class="flex w-full cursor-pointer gap-2.5 p-2.5 hover:bg-[#eeeeee] dark:hover:bg-[#41415ebb]">
        <img :src="getPinnedIcon(pathToBits(fullPath), user.currentUser!.userName)" />
        <span>{{ name }}</span>
      </div>
    </div>
    <Separator class="bg-[#b0b0b0bb] dark:bg-[#6d6d6dbb]" />
    <div class="w-full"></div>
  </div>
</template>

<style scoped>
.fe-left img {
  width: 20px;
  aspect-ratio: 1;
}
</style>
