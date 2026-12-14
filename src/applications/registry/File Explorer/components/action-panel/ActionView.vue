<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { CheckIcon, ChevronRight } from "@lucide/vue";
import { OnClickOutside } from "@vueuse/components";
import { h, inject, ref } from "vue";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { ICONS } from "@/utils/icons";
import { callWithDelay, noop } from "@/utils/utils";

import type { FileExplorerMenuViews, FileExplorerPaneType, FileExplorerViewData } from "../../types";
import { FILE_OPTION_STATE_KEY } from "../../utils";
import DetailsPaneIcon from "../icons/DetailsPaneIcon.vue";
import DetailsViewIcon from "../icons/DetailsViewIcon.vue";
import ExtraLargeViewIcon from "../icons/ExtraLargeViewIcon.vue";
import FileExtensionIcon from "../icons/FileExtensionIcon.vue";
import ItemCheckBoxIcon from "../icons/ItemCheckBoxIcon.vue";
import LargeViewIcon from "../icons/LargeViewIcon.vue";
import ListViewIcon from "../icons/ListViewIcon.vue";
import MediumViewIcon from "../icons/MediumViewIcon.vue";
import NavigationPaneIcon from "../icons/NavigationPaneIcon.vue";
import PreviewPaneIcon from "../icons/PreviewPaneIcon.vue";
import SmallViewIcon from "../icons/SmallViewIcon.vue";
import ActiveLabel from "./ActiveLabel.vue";

type ViewMenuOptions = "navigation" | "item_check" | "file_ext" | "hidden";

const explorerMenuState = inject(FILE_OPTION_STATE_KEY)!;

const isMenuOpen = ref(false);
let _open = noop;

let _close = noop;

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

function setCurrentView(view: FileExplorerMenuViews) {
  explorerMenuState.view.currentView = view;
}

function setPaneType(type: FileExplorerPaneType) {
  explorerMenuState.view.paneType = explorerMenuState.view.paneType !== type ? type : null;
}

function getViewMenuExtrasIdx(option: ViewMenuOptions) {
  let index = -1;
  switch (option) {
    case "navigation":
      index = 0;
      break;

    case "item_check":
      index = 1;
      break;

    case "file_ext":
      index = 2;
      break;

    case "hidden":
      index = 3;
      break;
  }

  if (index == -1) {
    throw new Error("Invalid view menu key!");
  }

  return index;
}

function toggleViewMenuExtras(option: ViewMenuOptions) {
  let index = getViewMenuExtrasIdx(option);

  explorerMenuState.view.extra[index] = !explorerMenuState.view.extra[index];
}

function isViewMenuExtraActive(option: ViewMenuOptions) {
  let index = getViewMenuExtrasIdx(option);

  return explorerMenuState.view.extra[index];
}

const explorerViews: FileExplorerViewData[] = [
  {
    key: "xl",
    name: "Extra large icons",
    icon: ExtraLargeViewIcon,
  },
  {
    key: "lg",
    name: "Large icons",
    icon: LargeViewIcon,
  },
  {
    key: "md",
    name: "Medium-sized icons",
    icon: MediumViewIcon,
  },
  {
    key: "sm",
    name: "Small icons",
    icon: SmallViewIcon,
  },
  {
    key: "list",
    name: "List",
    icon: ListViewIcon,
  },
  {
    key: "details",
    name: "Details",
    icon: DetailsViewIcon,
  },
];
</script>

<template>
  <DropdownMenu v-model:open="isMenuOpen">
    <DropdownMenuTrigger as-child>
      <button
        class="flex cursor-pointer items-center gap-1.5 px-3 py-2 hover:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]"
        @pointerdown="openMenu">
        <Icon :icon="ICONS['list']" />
        <span> View </span>
        <Icon :icon="ICONS['chevron-down']" />
      </button>
    </DropdownMenuTrigger>
    <OnClickOutside @trigger="closeMenu">
      <DropdownMenuContent class="mt-1.5 bg-gray-100 p-1.5 dark:bg-[#090916bb]">
        <DropdownMenuGroup tabindex="1" class="min-w-[200px] text-sm">
          <DropdownMenuItem v-for="view of explorerViews" :key="view.key" as-child @click="setCurrentView(view.key)">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.view.currentView == view.key" />
              <span>
                <component :is="view.icon" class="text-[#41415ebb] dark:text-[#eeeeee]" />
              </span>
              <span>{{ view.name }}</span>
            </button>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator class="my-1.5" />
        <DropdownMenuGroup tabindex="1" class="min-w-[200px] text-sm">
          <DropdownMenuItem as-child @click="setPaneType('details')">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.view.paneType == 'details'" />
              <span>
                <DetailsPaneIcon class="dark:text-[#eeeeee]" />
              </span>
              <span>Details Pane</span>
            </button>
          </DropdownMenuItem>
          <DropdownMenuItem as-child @click="setPaneType('preview')">
            <button
              tabindex="1"
              class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
              <ActiveLabel :condition="explorerMenuState.view.paneType == 'preview'" />
              <span>
                <PreviewPaneIcon class="w-full dark:text-[#eeeeee]" />
              </span>
              <span>Preview Pane</span>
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
                  class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
                  <span class="bg-transparent p-0.5"></span>
                  <div class="flex w-full items-center justify-between">
                    <span>Show</span>
                    <ChevronRight class="text-[#757575bb] dark:text-[#eeeeee]" />
                  </div>
                </button>
              </DropdownMenuSubTrigger>
            </DropdownMenuItem>
            <DropdownMenuPortal>
              <DropdownMenuSubContent class="min-w-[200px] bg-gray-100 dark:bg-[#090916bb]">
                <DropdownMenuGroup class="min-w-[200px] text-sm">
                  <DropdownMenuItem as-child @click="toggleViewMenuExtras('navigation')">
                    <button
                      tabindex="1"
                      class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
                      <CheckIcon :class="[isViewMenuExtraActive('navigation') ? '' : 'invisible']" />
                      <span>
                        <NavigationPaneIcon />
                      </span>
                      <span>Navigation Pane</span>
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator class="my-1.5" />
                <DropdownMenuGroup class="min-w-[200px] text-sm">
                  <DropdownMenuItem as-child @click="toggleViewMenuExtras('item_check')">
                    <button
                      tabindex="1"
                      class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
                      <CheckIcon :class="[isViewMenuExtraActive('item_check') ? '' : 'invisible']" />
                      <span>
                        <ItemCheckBoxIcon />
                      </span>
                      <span>Item check boxes</span>
                    </button>
                  </DropdownMenuItem>
                  <DropdownMenuItem as-child @click="toggleViewMenuExtras('file_ext')">
                    <button
                      tabindex="1"
                      class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
                      <CheckIcon :class="[isViewMenuExtraActive('file_ext') ? '' : 'invisible']" />
                      <span>
                        <FileExtensionIcon />
                      </span>
                      <span>File name extensions</span>
                    </button>
                  </DropdownMenuItem>
                  <DropdownMenuItem as-child @click="toggleViewMenuExtras('hidden')">
                    <button
                      tabindex="1"
                      class="flex w-full cursor-pointer gap-2.5 py-2.5 pl-2 hover:bg-[#e8e9e8] focus:bg-[#e8e9e8] dark:hover:bg-[#41415ebb]">
                      <CheckIcon :class="[isViewMenuExtraActive('hidden') ? '' : 'invisible']" />
                      <span>
                        <Icon :icon="ICONS['hidden-items']" class="text-[#41415ebb] dark:text-[#eeeeee]" />
                      </span>
                      <span>Hidden items</span>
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
