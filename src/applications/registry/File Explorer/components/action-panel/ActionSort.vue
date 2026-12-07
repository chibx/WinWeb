<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { ChevronRightIcon } from "@lucide/vue";
import { OnClickOutside } from "@vueuse/components";
import { ref } from "vue";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import DropdownMenuSub from "@/components/ui/dropdown-menu/DropdownMenuSub.vue";
import DropdownMenuSubContent from "@/components/ui/dropdown-menu/DropdownMenuSubContent.vue";
import DropdownMenuSubTrigger from "@/components/ui/dropdown-menu/DropdownMenuSubTrigger.vue";
import { ICONS } from "@/utils/icons";
import { callWithDelay, noop } from "@/utils/utils";

const isMenuOpen = ref(false);
let _open = noop;
let _close = noop;

const GROUPBY = [
  {
    name: "Name",
    action: noop,
    disabled: false,
  },
  {
    name: "Date",
    action: noop,
    disabled: false,
  },
  {
    name: "Type",
    action: noop,
    disabled: false,
  },
  {
    name: "Size",
    action: noop,
    disabled: false,
  },
  {
    name: "Date Created",
    action: noop,
    disabled: false,
  },
  {
    name: "Date Modified",
    action: noop,
    disabled: false,
  },
  {
    name: "Dimensions",
    action: noop,
    disabled: false,
  },
];

function openMenu() {
  _close();
  if (isMenuOpen.value) return;
  _open = callWithDelay(() => {
    isMenuOpen.value = true;
  }, 200);
}

function closeMenu() {
  _open();
  if (!isMenuOpen.value) return;
  _close = callWithDelay(() => {
    isMenuOpen.value = false;
  }, 200);
}
</script>

<template>
  <DropdownMenu v-model:open="isMenuOpen">
    <DropdownMenuTrigger as-child>
      <button
        class="flex cursor-pointer items-center gap-1.5 px-3 py-2 hover:bg-[#eeeeee] dark:hover:bg-[#41415ebb]"
        @pointerdown="openMenu">
        <Icon :icon="ICONS['sort']" />
        <span> Sort </span>
        <Icon :icon="ICONS['chevron-down']" />
      </button>
    </DropdownMenuTrigger>
    <OnClickOutside @trigger="closeMenu">
      <DropdownMenuContent class="mt-1.5 bg-gray-100 p-1.5 dark:bg-[#090916bb]">
        <DropdownMenuGroup tabindex="1" class="min-w-[200px] text-sm">
          <DropdownMenuItem as-child>
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <span class="rounded-full bg-[#41415ebb] p-0.5 dark:bg-[#eeeeee]"></span>
              <span>Name</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child>
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <span class="rounded-full bg-[#41415ebb] p-0.5 dark:bg-[#eeeeee]"></span>
              <span>Date</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child>
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <span class="rounded-full bg-[#41415ebb] p-0.5 dark:bg-[#eeeeee]"></span>
              <span>Type</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child>
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <span class="bg-transparent p-0.5"></span>
              <div class="flex w-full items-center justify-between">
                <span>More</span>
                <ChevronRightIcon class="text-[#757575bb] dark:text-[#eeeeee]" />
              </div>
            </button>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator class="my-1.5" />
        <DropdownMenuGroup tabindex="1" class="min-w-[200px] text-sm">
          <DropdownMenuItem as-child>
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <span class="rounded-full bg-[#41415ebb] p-0.5 dark:bg-[#eeeeee]"></span>
              <span>Ascending</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child>
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <span class="rounded-full bg-[#41415ebb] p-0.5 dark:bg-[#eeeeee]"></span>
              <span>Descending</span>
            </button>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator class="my-1.5" />
        <DropdownMenuGroup tabindex="1" class="min-w-[200px] text-sm">
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <DropdownMenuItem as-child>
                <button
                  tabindex="1"
                  class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
                  <span class="bg-transparent p-0.5"></span>
                  <div class="flex w-full items-center justify-between">
                    <span>Group by</span>
                    <ChevronRightIcon class="text-[#757575bb] dark:text-[#eeeeee]" />
                  </div>
                </button>
              </DropdownMenuItem>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem
                v-for="{ name, action, disabled } in GROUPBY"
                :disabled="disabled"
                @click="action"
                :key="name">
                <button
                  tabindex="1"
                  class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
                  <span class="rounded-full bg-[#41415ebb] p-0.5 dark:bg-[#eeeeee]"></span>
                  <span>{{ name }}</span>
                </button>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </OnClickOutside>
  </DropdownMenu>
</template>

<style scoped></style>
