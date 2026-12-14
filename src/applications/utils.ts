import { uid } from "uid";
import { reactive, ref, shallowRef } from "vue";

import { screenDimensions } from "@/utils/utils";

import type { ApplicationProps, OpenWindow } from "./types";

export const TASKBAR_HEIGHT = 50;

export const openWindows = reactive<OpenWindow[]>([]);

/**
 * @param name Application name
 * @param opener Data about the resource that called the app
 *
 * @returns A reactive object
 */
export function createWindowObject(name: string, props: ApplicationProps) {
  const { height, width } = screenDimensions;
  const obj = reactive<OpenWindow>({
    id: uid(15),
    name: name,
    coords: {
      height: (height - TASKBAR_HEIGHT) * 0.8,
      width: width * 0.7,
      x: width * 0.15,
      y: (height - TASKBAR_HEIGHT) * 0.1,
    },
    props,
    isActive: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: openWindows.length,
  });

  return obj;
}

export function getTaskIconX(appName: string) {
  const taskbarIconEl = document.querySelector(`#task-wrapper [data-name="${appName}"]`);

  return taskbarIconEl?.getBoundingClientRect().left;
}
