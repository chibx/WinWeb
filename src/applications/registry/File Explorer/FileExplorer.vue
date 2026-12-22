<script lang="ts" setup>
import { uid } from "uid";
import { capitalize, computed, provide, reactive, ref, shallowReactive } from "vue";

import type { ApplicationExpose, ApplicationProps } from "@/applications/types";
import { useUser } from "@/stores/user";

// import FileExplorerTopMenu from "./components/TopMenu.vue";
import FileExplorerTab from "./components/FileExplorerTab.vue";
import FileExplorerMenuBar from "./components/MenuBar.vue";
import type { FileExplorerMenuOptionState, FileExplorerTabProp, PinnedLocationMeta } from "./types";
import {
  FILE_OPTION_STATE_KEY,
  getPathFromProps,
  getPinnedLocations,
  HOME,
  PATH,
  PINNED_LOCATIONS_KEY,
  TAB_KEY,
  TABS,
} from "./utils";

const props = defineProps<ApplicationProps>();
const rect: ApplicationExpose = {
  minHeight: ref(0),
  minWidth: ref(0),
};
defineExpose(rect);

const user = useUser();

const initialEntry: FileExplorerTabProp = {
  key: uid(),
  path: getPathFromProps(props),
};
const tabs = shallowReactive<FileExplorerTabProp[]>([initialEntry]);
const tabKey = ref(initialEntry.key);
const $path = computed({
  get: () => {
    const currentTab = tabs.find((tab) => {
      return tab.key === tabKey.value;
    })?.path;

    return currentTab || HOME;
  },
  set: (val) => {
    const currentTab = tabs.find((tab) => {
      return tab.key === tabKey.value;
    });

    if (currentTab) {
      currentTab.path = val;
    }
  },
});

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

provide(PATH, $path);
provide(TABS, tabs);
provide(TAB_KEY, tabKey);
provide(FILE_OPTION_STATE_KEY, menuOptionState);
provide(PINNED_LOCATIONS_KEY, pinnedLocations);
</script>

<template>
  <div class="file-exp flex h-full w-full flex-col">
    <FileExplorerMenuBar />
    <KeepAlive>
      <template v-for="tab in tabs">
        <FileExplorerTab v-if="tabKey === tab.key" :key="tab.key" />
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
