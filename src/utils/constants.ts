import type { DesktopConfig, TaskBarConfig } from "@/types/config";

export const TASKBAR_ICON_SIZE = 50; // 50px
// export const SPACE_AFTER_RIGHT_BAR = 16; // 16px
export const DEFAULT_TASKBAR_CONFIG: TaskBarConfig = {
  position: "bottom",
  iconPosition: "center",
  shouldHide: false,
  // TODO Make these two accept an array of value [r, g, b, a]
  style: {
    bgColor: "#1b0027",
    iconHoverColor: "#ffffff41",
    taskbarOpacity: 0.8,
  },
};

export const DEFAULT_DESKTOP_CONFIG: DesktopConfig = {};
export const SYSTEM_USER = 0;

import type { Component } from "vue";

import Astro_FileIcon from "@/components/icons/file-extensions/Astro.vue";
import Audio_FileIcon from "@/components/icons/file-extensions/Audio.vue";
import C_FileIcon from "@/components/icons/file-extensions/C.vue";
import Cpp_FileIcon from "@/components/icons/file-extensions/Cpp.vue";
import Css_FileIcon from "@/components/icons/file-extensions/Css.vue";
import Dart_FileIcon from "@/components/icons/file-extensions/Dart.vue";
import Golang_FileIcon from "@/components/icons/file-extensions/Golang.vue";
import Html_FileIcon from "@/components/icons/file-extensions/Html.vue";
import Image_FileIcon from "@/components/icons/file-extensions/Image.vue";
import Javascript_FileIcon from "@/components/icons/file-extensions/Javascript.vue";
import Json_FileIcon from "@/components/icons/file-extensions/Json.vue";
import Pdf_FileIcon from "@/components/icons/file-extensions/Pdf.vue";
import PlainText_FileIcon from "@/components/icons/file-extensions/PlainText.vue";
import SQL_FileIcon from "@/components/icons/file-extensions/SQL.vue";
import Typescript_FileIcon from "@/components/icons/file-extensions/Typescript.vue";
import TypescriptDef_FileIcon from "@/components/icons/file-extensions/TypescriptDef.vue";
import Video_FileIcon from "@/components/icons/file-extensions/Video.vue";

const EXTENSIONS_TO_ICON_COMPONENTS = new Map<string[], Component>([
  [[".c"], C_FileIcon],
  [[".cpp", ".cc"], Cpp_FileIcon],
  [[".js"], Javascript_FileIcon],
  [[".ts"], Typescript_FileIcon],
  [[".d.ts"], TypescriptDef_FileIcon],
  [[".json"], Json_FileIcon],
  [[".astro"], Astro_FileIcon],
  [[".html", ".htm"], Html_FileIcon],
  [[".css"], Css_FileIcon],
  [[".dart"], Dart_FileIcon],
  [[".pdf"], Pdf_FileIcon],
  [[".sql"], SQL_FileIcon],
  [[".go"], Golang_FileIcon],
  [[".txt"], PlainText_FileIcon],
  [[".jpeg", ".jpg", ".png", ".webp", ".gif"], Image_FileIcon],
  [[".mp4", ".webm", ".ogg"], Video_FileIcon],
  [[".mp3", ".aac", ".m4a", ".opus", ".wav"], Audio_FileIcon],
]);

export const EXTENSIONS = Array.from(EXTENSIONS_TO_ICON_COMPONENTS.keys()).map((e) => (e.length > 1 ? e : e[0]));
export const FILE_ICONS = Array.from(EXTENSIONS_TO_ICON_COMPONENTS.values());
