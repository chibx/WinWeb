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
const { left, update } = useElementBounding(() => startMenuIcon.value);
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

// watch(
//     () => taskbar.config.iconPosition,
//     () => {
//         delay(350).then(update);
//     },
// );

// TODO Handle the case of when users change taskbar position
const trueLeft = computed(() => {
  return taskbar.config.iconPosition === "center" ? left.value - 100 : left.value + 20;
});

const bgStyles = computed<CSSProperties>(() => {
  if (startMenu.styles.gradient) {
    return {
      // TODO:  Make the gradient possibly and array of gradients
      backgroundImage: rgbToHex(...startMenu.styles.bgColor),
    };
  }
  // const [r, g, b] = startMenuStyles.bgColor;

  return {
    // backgroundColor: mat2Color(r, g, b, startMenuStyles.opacity),
  };
});
</script>

<template>
  <div
    ref="startMenuEl"
    class="start-menu h-150 w-[600px] rounded-lg p-5"
    :style="{
      position: 'absolute',
      // left: trueLeft + 'px',
      transform: `translateX(${trueLeft}px)`,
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
  /*background-image: linear-gradient(
        to bottom left,
        rgb(50, 169, 255) 20%,
        rgba(0, 149, 255, 0.435) 50%,
        rgb(122, 200, 255)
    );*/

  background-color: #f1f1f1;
  box-shadow:
    inset 5px 0px 20px #929292ad,
    inset -5px 0px 20px #929292ad;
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
