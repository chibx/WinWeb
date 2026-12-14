import { defineStore } from "pinia";
import { reactive, computed } from "vue";

import type { TaskBarIcon } from "@/types/taskbar";
import { hexToRgb } from "@/utils/utils";

import { useSettings } from "./settings";

export const useTaskbar = defineStore("taskbar", () => {
  const settings = useSettings();
  const config = computed(() => settings.config.taskbar);
  const taskbarIcons = reactive<TaskBarIcon[]>([]);
  const taskbarVars = computed(() => {
    const { taskbarOpacity } = settings.config.taskbar.style;
    const taskbarBG_RGB = hexToRgb(settings.config.taskbar.style.bgColor) || [140, 80, 240];
    return {
      // "--taskbar-bg": settings.config.taskbar.style.bgColor,
      "--taskbar-bg": `rgba(${taskbarBG_RGB[0]},${taskbarBG_RGB[1]},${taskbarBG_RGB[2]},${settings.config.taskbar.style.taskbarOpacity})`,
      "--icon-hover-color": settings.config.taskbar.style.iconHoverColor,
    };
  });

  return {
    config,
    taskbarIcons,
    taskbarVars,
  };
});
