<script setup lang="ts">
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

import FileActionPanel from "./ActionPanel.vue";
import FileControlPanel from "./ControlPanel.vue";
import FileExplorerLeft from "./FileExplorerLeft.vue";
</script>

<template>
  <FileControlPanel />
  <FileActionPanel />
  <div class="h-full">
    <ResizablePanelGroup class="h-full w-full" direction="horizontal">
      <ResizablePanel :min-size="15" :max-size="20">
        <FileExplorerLeft />
      </ResizablePanel>
      <ResizableHandle class="bg-[#eeeeee] dark:bg-[#58588ebb]" />
      <ResizablePanel>
        <div class="main-view"></div>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>
</template>

<style scoped></style>
