import { capitalize, type InjectionKey, type Reactive, type Ref } from "vue";

import type { ApplicationProps } from "@/applications/types";

import type {
  FileExplorerMenuOptionState,
  FileExplorerTabProp,
  FilePathCheckResult,
  PinnedLocationMeta,
} from "./types";

// KEYZ
export const TABS_KEY: InjectionKey<Reactive<FileExplorerTabProp[]>> = Symbol();
export const FILE_OPTION_STATE_KEY: InjectionKey<Reactive<FileExplorerMenuOptionState>> = Symbol();
export const CURRENT_TAB_KEY: InjectionKey<Ref<string>> = Symbol();
export const PINNED_LOCATIONS_KEY: InjectionKey<Ref<PinnedLocationMeta[]>> = Symbol();
//

const MY_PC = "My PC";
export const SEP = "\\";
export const ROOT_PATH = "C:";
export const HOME = "Home";
/**
 *   if (endName == "Home") {
 *     return "/icons/home.svg";
 *   }
 */

// The icons that show in the Home page display only
// Different from the ones that show on the sidebar and tabs
const SPECIAL_FOLDERS_TO_ICONS = new Map<string, string>([
  ["Videos", "/icons/videos_folder.svg"],
  ["Pictures", "/icons/pictures_folder.svg"],
  ["Documents", "/icons/documents_folder.svg"],
  ["Music", "/icons/music_folder.svg"],
  ["Downloads", "/icons/downloads_folder.svg"],
]);

const PINNED_LOCATION_TO_ICONS = new Map<string, string>([
  ["Videos", "/icons/videos_library.webp"],
  ["Pictures", "/icons/photos.svg"],
  ["Documents", "/icons/documents_library.webp"],
  ["Music", "/icons/music_library.webp"],
  ["Downloads", "/icons/downloads_folder.svg"],
]);

export const DETAIL_OPTION_TO_LABEL = {
  Name: "Name",
  Size: "Size",
  Type: "Type",
  Created: "Date Created",
  Modified: "Date Modified",
} as const;

export async function assertFilePath(path: string): Promise<FilePathCheckResult> {
  return 1;
}

export function isValidName(name: string) {
  return !/[#*\\/="|,`~%@$^&]/.test(name);
}

export function getPathFromProps(props: ApplicationProps) {
  const { opener } = props;
  if (opener?.type === "file" && opener.path && opener.path.startsWith(ROOT_PATH + SEP)) {
    return opener.path;
  }
  return HOME;
}

export function pathToBits(path: string): string[] {
  const bits = exTrail(path).split(SEP);

  return bits;
}

export function getEndName(path: string) {
  path = exTrail(path);
  return path.split(SEP).at(-1)!;
}

export function isUserDirectory(bits: string[], userName: string) {
  if (bits.length < 3) return false;

  return (
    bits[2].toLowerCase() == userName.toLowerCase() &&
    bits[1].toLowerCase() == "users" &&
    bits[0].toLowerCase() == ROOT_PATH.toLowerCase()
  );
}

export function isSpecialDirectory(bits: string[], userName: string) {
  if (bits.length < 4) return false;

  const sp = capitalize(bits[3].toLowerCase());

  return (
    PINNED_LOCATION_TO_ICONS.has(sp) &&
    bits[2].toLowerCase() == userName.toLowerCase() &&
    bits[1].toLowerCase() == "users" &&
    bits[0].toLowerCase() == ROOT_PATH.toLowerCase()
  );
}

export function getTabBarIcon(bits: string[], userName: string) {
  const isSpecial = bits.length == 4 && isSpecialDirectory(bits, userName);

  // HOME | MY PC | Disk (C:)
  if (bits.length == 1) {
    switch (true) {
      case bits[0] == HOME:
        return "/icons/home.svg";
      case bits[0] == MY_PC:
        return "/icons/computer.svg";
      case bits[0].toUpperCase() == ROOT_PATH:
        return "/icons/hard_drive.webp";
    }
  } else if (isSpecial) {
    return PINNED_LOCATION_TO_ICONS.get(capitalize(bits[3].toLowerCase()))!;
  }

  return "/icons/folder.svg";
}

export function getSpecialFolderIcons(bits: string[], userName: string): string {
  let endName = "";
  if (isSpecialDirectory(bits, userName)) {
    endName = bits[3];
  }

  return SPECIAL_FOLDERS_TO_ICONS.get(endName) || "/icons/folder.svg";
}

function exTrail(path: string) {
  return path.endsWith(SEP) ? path.slice(0, path.length - 1) : path;
}

// for dummy data
function _mergeUserSpecialDir(userName: string, folder: string) {
  return `${ROOT_PATH}\\Users\\${userName}\\${folder}`;
}

export async function getPinnedLocations(userName?: string): Promise<PinnedLocationMeta[]> {
  // == is on purpose for implicit type check
  return userName == undefined
    ? []
    : [
        {
          name: "Videos",
          fullPath: _mergeUserSpecialDir(userName, "Videos"),
        },
        {
          name: "Pictures",
          fullPath: _mergeUserSpecialDir(userName, "Pictures"),
        },
        {
          name: "Music",
          fullPath: _mergeUserSpecialDir(userName, "Music"),
        },
        {
          name: "Documents",
          fullPath: _mergeUserSpecialDir(userName, "Documents"),
        },
        {
          name: "Downloads",
          fullPath: _mergeUserSpecialDir(userName, "Downloads"),
        },
      ];
}
