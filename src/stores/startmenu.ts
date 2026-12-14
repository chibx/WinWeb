import { toReactive, useLocalStorage } from "@vueuse/core";
import { acceptHMRUpdate, defineStore } from "pinia";
import { ref } from "vue";

import type { StartMenuStyles } from "@/types/desktop";

const START_MENU_CONFIG_KEY = "startMenu";

export const useStartMenu = defineStore("start-menu", () => {
  const isOpen = ref(false);
  const startMenuIcon = ref<HTMLElement | null>(null); // This is only to ensure that during HMR updates i dont store an old copy
  const styles = toReactive<StartMenuStyles>(
    useLocalStorage<StartMenuStyles>(
      START_MENU_CONFIG_KEY,
      {
        bgColor: [245, 248, 250],
        opacity: 0.85,
      },
      { mergeDefaults: true },
    ),
  );

  return {
    isOpen,
    styles,
    startMenuIcon,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStartMenu, import.meta.hot));
}
