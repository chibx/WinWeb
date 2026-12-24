import { computedAsync, useBattery, useDark, useKeyModifier, useWindowSize } from "@vueuse/core";
import { reactive, ref } from "vue";

import type { PromiseOrNot } from "@/applications/types";
import Default from "@/components/icons/file-extensions/Default.vue";
import type { DesktopIconWithFocus } from "@/types/desktop";
import type { User } from "@/types/idb";

import { EXTENSIONS, FILE_ICONS } from "./constants";

export const showLoginForm = ref(false);
export const isHomeScreenLoading = ref(false);
export const isLoginSuccess = ref(false);
export const hideLogin = computedAsync(async () => {
  const res = isLoginSuccess.value && !isHomeScreenLoading.value;
  if (res) {
    await delay(1000);
  }
  return res;
});
export const totalUsers = ref<User[]>([]);
export const isDark = useDark();
export const desktopIcons = new Set<DesktopIconWithFocus>();
export const focusedIcons = new Set<DesktopIconWithFocus>();
export const events = ["keydown", "keyup"] as (keyof WindowEventMap)[];
export const screenDimensions = reactive(useWindowSize());
export const battery = useBattery();
export const keyboardKeys = reactive({
  shift: useKeyModifier("Shift", { initial: false, events }),
  ctrl: useKeyModifier("Control", { initial: false, events }),
});

export function delay(number: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, number);
  });
}

export function callWithDelay(fn: () => void, delay: number) {
  let id: number | undefined = setTimeout(fn, delay) as unknown as number;
  return function () {
    clearTimeout(id);
    id = undefined;
  };
}

export function pad(str: string | number) {
  return ("" + str).padStart(2, "0");
}

/** This handler is used to close event handlers */
export function createHandler<T = boolean>(): [Set<() => PromiseOrNot<T>>, FunctionHandler<T>] {
  const listeners = new Set<() => PromiseOrNot<T>>();

  return [
    listeners,
    (_fc) => {
      let func: (() => PromiseOrNot<T>) | undefined = _fc;
      listeners.add(func);

      return () => {
        listeners.delete(func as () => PromiseOrNot<T>);
        func = undefined;
      };
    },
  ];
}

export type FunctionHandler<T = boolean> = (func: (...args: unknown[]) => PromiseOrNot<T>) => () => void;

/** Alpha receives numbers between 0 - 1 */
export function mat2Color(r: number, g: number, b: number, alpha: number) {
  return `rgba(${r}, ${g}, ${b}, ${alpha / 100})`;
}

// https://stackoverflow.com/questions/5623838/rgb-to-hex-and-hex-to-rgb
function componentToHex(c: number) {
  var hex = c.toString(16);
  return hex.length == 1 ? "0" + hex : hex;
}

export function rgbToHex(r: number, g: number, b: number) {
  return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
}

export function hexToRgb(hex: string): [r: number, g: number, b: number] | null {
  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)] : null;
}

export const noop = () => {};
export const noop_true = () => true;
export const noop_false = () => false;

export function getIconComponentByFileExtension(fileName: string) {
  const len = EXTENSIONS.length;
  for (let i = 0; i < len; i++) {
    const ext = EXTENSIONS[i];
    if (Array.isArray(ext)) {
      for (const v of ext) {
        if (fileName.endsWith(v)) {
          return FILE_ICONS[i];
        }
      }
    } else {
      if (fileName.endsWith(ext)) {
        return FILE_ICONS[i];
      }
    }
  }

  return Default;
}
