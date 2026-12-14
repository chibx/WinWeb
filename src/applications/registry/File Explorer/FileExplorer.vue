<script lang="ts" setup>
import { uid } from "uid";
import { computed, provide, reactive, ref, shallowReactive } from "vue";

import type { ApplicationExpose, ApplicationProps } from "@/applications/types";

// import FileExplorerTopMenu from "./components/TopMenu.vue";
import FileExplorerTab from "./components/FileExplorerTab.vue";
import FileExplorerMenuBar from "./components/MenuBar.vue";
import type { FileExplorerMenuOptionState, FileExplorerTabProp } from "./types";
import { FILE_OPTION_STATE_KEY, getDataFromProps, PATH, TAB_KEY, TABS } from "./utils";

const props = defineProps<ApplicationProps>();
const rect: ApplicationExpose = {
  minHeight: ref(0),
  minWidth: ref(0),
};
defineExpose(rect);

const initialEntry: FileExplorerTabProp = {
  key: uid(),
  path: getDataFromProps(props),
};
const tabs = shallowReactive<FileExplorerTabProp[]>([initialEntry]);
const tabKey = ref(initialEntry.key);
const $path = computed({
  get: () => {
    const currentTab = tabs.find((tab) => {
      return tab.key === tabKey.value;
    })?.path;

    return currentTab || "Home";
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

const pinned = ref([]);

const menuOptionState = reactive<FileExplorerMenuOptionState>({
  sort: {
    sortBy: "Name",
    order: "desc",
    groupBy: null,
  },
  view: {
    currentView: null,
    isDetailPane: false,
    isPreviewPane: false,
    extra: [false, false, false, false],
  },
});

provide(PATH, $path);
provide(TABS, tabs);
provide(TAB_KEY, tabKey);
provide(FILE_OPTION_STATE_KEY, menuOptionState);
</script>

<template>
  <div class="file-exp flex h-full w-full flex-col">
    <FileExplorerMenuBar />
    <KeepAlive>
      <template v-for="tab in tabs">
        <FileExplorerTab v-if="tabKey === tab.key" :key="tab.key" />
      </template>
    </KeepAlive>

    <!-- <div class="h-full w-full">
            <FileExplorerTopMenu />
        </div> -->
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
