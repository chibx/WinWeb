import type { Component } from "vue";

export type FileExplorerTabProp = {
  key: string;
  path: string;
};

export type FilePathCheckResult = 1 | "NOT_FOUND" | "FORBIDDEN";

export type FileExplorerMenuViews = "xl" | "lg" | "md" | "sm" | "details";
export type FileExplorerMenuSort = "Name" | "Date" | "Type" | "Date Created" | "Date Modified";
export type FileExplorerGroupByNames = "Name" | "Type" | "Size" | "Date Created" | "Date Modified" | "Dimensions";
export type SortOrder = "asc" | "desc";
export type FileExplorerPaneType = "details" | "preview";

export type FileExplorerGroupByData = {
  name: FileExplorerGroupByNames;
  disabled: boolean;
};

export type FileExplorerViewData = {
  name: string;
  key: FileExplorerMenuViews;
  icon: Component;
};

export type FileExplorerDetailOptions = "Name" | "Type" | "Modified" | "Created" | "Size";

export type FileExplorerMenuOptionState = {
  sort: {
    sortBy: FileExplorerMenuSort | null;
    order: SortOrder;
    groupBy: FileExplorerGroupByNames | null;
  };
  view: {
    currentView: FileExplorerMenuViews | null;
    paneType: FileExplorerPaneType | null;
    extra: [navigation: boolean, item_check: boolean, file_ext: boolean, hidden: boolean];
  };
};

export type PinnedLocationMeta = {
  name: string;
  fullPath: string;
};
