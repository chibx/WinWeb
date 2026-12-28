<script lang="ts" setup>
import autoAnimate from "@formkit/auto-animate";
import { Icon } from "@iconify/vue";
import { uid } from "uid";
import { inject, useTemplateRef, onMounted } from "vue";

import { useUser } from "@/stores/user";
import { ICONS } from "@/utils/icons";

import { HOME, TABS_KEY, CURRENT_TAB_KEY, getEndName, getTabBarIcon, pathToBits } from "../utils";

const tabs = inject(TABS_KEY)!;
const currentTabKey = inject(CURRENT_TAB_KEY)!;
const tabsWrapper = useTemplateRef("tabs-wrapper");
const user = useUser();

async function closeTab(key: string) {
  const index = tabs.findIndex((e) => e.key === key);
  if (index === -1) {
    return;
  }

  tabs.splice(index, 1);

  // Transfer active tab to another tab
  const len = tabs.length;
  if (key === currentTabKey.value && len > 0) {
    // Activate the tab at the same index if there are still tabs to the left
    // i.e index 5 becomes 4 when 4 leaves
    const item = tabs.at(index <= len - 1 ? index : index - 1);
    if (item) {
      currentTabKey.value = item.key;
    }
  }
}

function addTabs() {
  const entry = {
    key: uid(),
    path: HOME,
  };

  tabs.push(entry);
  currentTabKey.value = entry.key;
}

function changeTabFocus(e: MouseEvent, key: string) {
  const el = (e.target as HTMLElement)?.closest(".close");
  if (el) {
    return;
  }
  currentTabKey.value = key;
}

onMounted(() => {
  autoAnimate(tabsWrapper.value!);
});
</script>

<template>
  <div class="tabs-wrapper-cont flex w-[calc(100%-130px)] select-none">
    <div ref="tabs-wrapper" class="tabs-wrapper flex overflow-x-auto pl-2.5">
      <!-- <div ref="parent" class=""> -->
      <div
        v-for="{ path, key } in tabs"
        :key="key"
        class="file-exp-tab flex w-[250px] cursor-pointer items-center justify-between px-2 py-2.5"
        :class="{ 'active rounded-t-sm': key === currentTabKey }"
        @click="changeTabFocus($event, key)">
        <div class="flex items-center gap-2.5">
          <img
            :src="getTabBarIcon(pathToBits(path), user.currentUser!.userName)"
            width="25"
            height="25"
            draggable="false"
            :alt="getEndName(path)" />
          <span class="w-[150px] overflow-x-hidden text-ellipsis whitespace-nowrap select-none"
            >{{ getEndName(path) }}
          </span>
        </div>
        <span
          aria-label="Close the tab"
          class="close cursor-pointer rounded-full p-0.5 hover:bg-[#eeeeee] dark:hover:bg-[#41415ebb]"
          @click="closeTab(key)">
          <Icon :icon="ICONS['close']" width="20" height="20" />
        </span>
      </div>
    </div>
    <div
      aria-label="Create File Explorer Tabs"
      class="add-tab ml-2 cursor-pointer place-self-center rounded-full p-1.5 text-black hover:bg-[#dadada] dark:text-white dark:hover:bg-[#41415ebb]"
      @click="addTabs">
      <Icon class="h-5 w-5" :icon="ICONS['plus-r']" width="20" height="20" />
    </div>
    <!-- </div> -->
  </div>
</template>

<style scoped>
.tabs-wrapper {
  scrollbar-width: none;
}

.tabs-wrapper-cont {
  /* height: 40px; */
  color: black;
}

.dark .tabs-wrapper-cont {
  color: white;
}

/* .dark .file-exp-tab:not(.active) {
} */

.active {
  background-color: white;
}

.dark .active {
  background-color: #41415ebb;
}
</style>
