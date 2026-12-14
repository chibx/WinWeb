<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { ChevronRightIcon } from "@lucide/vue";
import { OnClickOutside } from "@vueuse/components";
import { inject, ref } from "vue";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import DropdownMenuSub from "@/components/ui/dropdown-menu/DropdownMenuSub.vue";
import DropdownMenuSubContent from "@/components/ui/dropdown-menu/DropdownMenuSubContent.vue";
import DropdownMenuSubTrigger from "@/components/ui/dropdown-menu/DropdownMenuSubTrigger.vue";
import { ICONS } from "@/utils/icons";
import { callWithDelay, noop } from "@/utils/utils";

import type { FileExplorerGroupByData, FileExplorerGroupByNames, FileExplorerMenuSort, SortOrder } from "../../types";
import { FILE_OPTION_STATE_KEY } from "../../utils";
import ActiveLabel from "./ActiveLabel.vue";

const explorerMenuState = inject(FILE_OPTION_STATE_KEY)!;
const isMenuOpen = ref(false);
let _open = noop;
let _close = noop;

const name_noop = (name: FileExplorerGroupByNames) => {
  console.log(name);
  explorerMenuState.sort.groupBy = explorerMenuState.sort.groupBy === name ? null : name;
};

function setSortOrder(order: SortOrder) {
  explorerMenuState.sort.order = order;
}

function setSortType(type: FileExplorerMenuSort) {
  explorerMenuState.sort.sortBy = type;
}

const GROUPBY: FileExplorerGroupByData[] = [
  {
    name: "Name",
    disabled: false,
  },
  {
    name: "Type",
    disabled: false,
  },
  {
    name: "Size",
    disabled: false,
  },
  {
    name: "Date Created",
    disabled: false,
  },
  {
    name: "Date Modified",
    disabled: false,
  },
  {
    name: "Dimensions",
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
          <DropdownMenuItem as-child @click="setSortType('Name')">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.sort.sortBy == 'Name'" />
              <span>Name</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child @click="setSortType('Date')">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.sort.sortBy == 'Date'" />
              <span>Date</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child @click="setSortType('Type')">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.sort.sortBy == 'Type'" />
              <span>Type</span>
            </button>
          </DropdownMenuItem>

          <DropdownMenuSub>
            <DropdownMenuItem as-child>
              <DropdownMenuSubTrigger as-child>
                <button
                  tabindex="1"
                  class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
                  <span class="bg-transparent p-0.5"></span>
                  <div class="flex w-full items-center justify-between">
                    <span>More</span>
                    <ChevronRightIcon class="text-[#757575bb] dark:text-[#eeeeee]" />
                  </div>
                </button>
              </DropdownMenuSubTrigger>
            </DropdownMenuItem>
            <DropdownMenuPortal>
              <DropdownMenuSubContent class="-mt-1.5 ml-1.5 min-w-[200px] bg-gray-100 dark:bg-[#090916bb]">
                <DropdownMenuGroup class="min-w-[200px] text-sm">
                  <DropdownMenuItem as-child @click="setSortType('Date Created')">
                    <button
                      tabindex="1"
                      class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
                      <ActiveLabel :condition="explorerMenuState.sort.sortBy == 'Date Created'" />
                      <span>Date Created</span>
                    </button>
                  </DropdownMenuItem>
                  <DropdownMenuItem as-child @click="setSortType('Date Modified')">
                    <button
                      tabindex="1"
                      class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
                      <ActiveLabel :condition="explorerMenuState.sort.sortBy == 'Date Modified'" />
                      <span>Date Modified</span>
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator class="my-1.5" />
        <DropdownMenuGroup tabindex="1" class="min-w-[200px] text-sm">
          <DropdownMenuItem as-child @click="setSortOrder('asc')">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.sort.order == 'asc'" />
              <span>Ascending</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child @click="setSortOrder('desc')">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.sort.order == 'desc'" />
              <span>Descending</span>
            </button>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator class="my-1.5" />
        <DropdownMenuGroup tabindex="1" class="min-w-[200px] text-sm">
          <DropdownMenuSub>
            <DropdownMenuItem as-child>
              <DropdownMenuSubTrigger as-child>
                <button
                  tabindex="1"
                  class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
                  <span class="bg-transparent p-0.5"></span>
                  <div class="flex w-full items-center justify-between">
                    <span>Group by</span>
                    <ChevronRightIcon class="text-[#757575bb] dark:text-[#eeeeee]" />
                  </div>
                </button>
              </DropdownMenuSubTrigger>
            </DropdownMenuItem>
            <DropdownMenuPortal>
              <DropdownMenuSubContent class="-mt-1.5 ml-1.5 min-w-[200px] bg-gray-100 dark:bg-[#090916bb]">
                <DropdownMenuGroup class="min-w-[200px] text-sm">
                  <DropdownMenuItem
                    v-for="{ name, disabled } in GROUPBY"
                    :key="name"
                    :disabled="disabled"
                    @click="name_noop(name)"
                    as-child>
                    <button
                      tabindex="1"
                      class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 outline-gray-900 hover:bg-[#eeeeee] focus:outline dark:outline-white dark:hover:bg-[#41415ebb]">
                      <ActiveLabel :condition="explorerMenuState.sort.groupBy == name" />
                      <span>{{ name }}</span>
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </OnClickOutside>
  </DropdownMenu>
</template>

<style scoped></style>
