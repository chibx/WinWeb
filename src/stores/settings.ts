import { toReactive, useLocalStorage } from "@vueuse/core";
import { defineStore } from "pinia";
import { reactive, toRefs } from "vue";

import type { Setting } from "@/types/config";
import { DEFAULT_DESKTOP_CONFIG, DEFAULT_TASKBAR_CONFIG } from "@/utils/constants";

import { useUser } from "./user";

export const useSettings = defineStore("settings", () => {
  const user = useUser();
  const settings = toRefs(
    toReactive<Setting>(
      useLocalStorage<Setting>(() => `user-${user.currentUser?.id}`, {
        taskbar: DEFAULT_TASKBAR_CONFIG,
        desktop: DEFAULT_DESKTOP_CONFIG,
      }),
    ),
  );

  return settings;
});
