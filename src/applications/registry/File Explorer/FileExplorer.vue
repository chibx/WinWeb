<script lang="ts" setup>
import { animate } from "motion";
import { uid } from "uid";
import { capitalize, computed, inject, provide, reactive, ref, shallowReactive, watch } from "vue";

import { useAppAction } from "@/applications";
import type { ApplicationExpose, ApplicationProps } from "@/applications/types";
import { useUser } from "@/stores/user";
import { APP_EL } from "@/utils/keys";

import FileExplorerTab from "./components/FileExplorerTab.vue";
import FileExplorerMenuBar from "./components/MenuBar.vue";
import type { FileExplorerMenuOptionState, FileExplorerTabProp, PinnedLocationMeta } from "./types";
import {
  FILE_OPTION_STATE_KEY,
  getPathFromProps,
  getPinnedLocations,
  PINNED_LOCATIONS_KEY,
  CURRENT_TAB_KEY,
  TABS_KEY,
} from "./utils";

const props = defineProps<ApplicationProps>();
const rect: ApplicationExpose = {
  minHeight: ref(0),
  minWidth: ref(0),
};
defineExpose(rect);

const appWindowEl = inject(APP_EL)!;
const appAction = useAppAction();
const user = useUser();

const initialEntry: FileExplorerTabProp = {
  key: uid(),
  path: getPathFromProps(props),
};
const tabs = reactive<FileExplorerTabProp[]>([initialEntry]);
const currentTabKey = ref(initialEntry.key);

const pinnedLocations = ref<PinnedLocationMeta[]>(await getPinnedLocations(user.currentUser?.userName));

const menuOptionState = reactive<FileExplorerMenuOptionState>({
  sort: {
    sortBy: "Name",
    order: "desc",
    groupBy: null,
  },
  view: {
    currentView: "lg",
    paneType: null,
    extra: [false, false, false, false],
  },
});

watch(
  () => tabs.length,
  async (newVal) => {
    if (newVal === 0) {
      await animate(
        appWindowEl.value!,
        {
          transform: ["scale(1)", "scale(0.75)"],
          opacity: 0,
        },
        { duration: 0.2 },
      );
      appAction?.close();
      console.log("Yo you zero");
    }
  },
);

provide(TABS_KEY, tabs);
provide(CURRENT_TAB_KEY, currentTabKey);
provide(FILE_OPTION_STATE_KEY, menuOptionState);
provide(PINNED_LOCATIONS_KEY, pinnedLocations);
</script>

<template>
  <div class="file-exp flex h-full w-full flex-col">
    <FileExplorerMenuBar />
    <KeepAlive>
      <template v-for="tab in tabs">
        <FileExplorerTab v-if="currentTabKey === tab.key" :key="tab.key" />
      </template>
    </KeepAlive>
  </div>
</template>

<style scoped>
:global(:root) {
  --exp-bg: white;
}

:global(.dark) {
  --exp-bg: #0a0a1aec;
}

.file-exp {
  background-color: var(--exp-bg);
  backdrop-filter: blur(10px);
}
</style>
