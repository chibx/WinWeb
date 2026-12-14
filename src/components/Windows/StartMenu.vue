<script lang="ts" setup>
import { Icon } from "@iconify/vue";
import { onClickOutside, onKeyPressed, useElementBounding, useEventListener } from "@vueuse/core";
import { storeToRefs } from "pinia";
import { computed, onMounted, type CSSProperties } from "vue";
import { watch } from "vue";
import { ref } from "vue";

import { useStartMenu } from "@/stores/startmenu";
import { useTaskbar } from "@/stores/taskbar";
import { ICONS } from "@/utils/icons";
import { delay, rgbToHex } from "@/utils/utils";

// defineProps<StartMenuProps>();

// Access start menu icon
const startMenuEl = ref<HTMLElement | null>(null);
const taskbar = useTaskbar();
const startMenu = useStartMenu();
const { startMenuIcon } = storeToRefs(startMenu);
// const { left, update } = useElementBounding(startMenuIcon);
const { left, x, update } = useElementBounding(() => startMenuIcon.value);
update();
onClickOutside(
  startMenuEl,
  () => {
    startMenu.isOpen = false;
  },
  { ignore: () => [startMenuIcon] },
);

useEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    startMenu.isOpen = false;
  }
});

// TODO Handle the case of when users change taskbar position
const trueLeft = computed(() => {
  return taskbar.config.iconPosition === "center" ? "translateX(50%)" : "translateX(50px)";
});

const bgStyles = computed<CSSProperties>(() => {
  if (startMenu.styles.bgColor) {
    const [r, g, b] = startMenu.styles.bgColor;
    return {
      // TODO:  Make the gradient possibly and array of gradients
      backgroundColor: `rgba(${r}, ${g}, ${b}, ${Math.min(Math.abs(startMenu.styles.opacity), 1)})`,
      // backgroundColor: hex,
    };
  }

  return {};
});
</script>

<template>
  <div
    ref="startMenuEl"
    class="start-menu z-[850] h-150 w-[600px] rounded-lg p-5"
    :style="{
      position: 'absolute',
      // left: trueLeft + 'px',
      transform: trueLeft,
      bottom: '70px',
      ...bgStyles,
    }">
    <div class="flex flex-col gap-5">
      <div class="relative">
        <input name="start-search" type="text" class="start-search" placeholder="Search for anything..." />
        <Icon
          class="absolute top-1/2 left-2.5 h-[20px] w-[20px] -translate-y-1/2 text-blue-600"
          :icon="ICONS['search']" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.start-menu {
}

.start-search {
  width: 100%;
  /*border: none;*/
  color: black;
  outline: none;
  background-color: white;
  padding: 7.5px 20px 7.5px 35px;
  border-radius: 20px;
}

.start-search::placeholder {
  color: grey;
}

.start-search:focus {
  box-shadow: 1px 0 5px #949494;
}
</style>
