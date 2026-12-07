import type { ApplicationConfig } from "@/applications/types";
import { rClick } from "@/utils/desktop";

export default {
  install() {},
  uninstall() {},
  canOpen() {
    return {
      success: true,
    };
  },
  onRightClick: rClick,
} satisfies ApplicationConfig;
