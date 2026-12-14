export type DesktopConfig = object;

export type TaskBarConfig = {
  position: "top" | "right" | "bottom" | "left";
  iconPosition: "center" | "left";
  shouldHide: boolean;
  style: {
    bgColor: string;
    iconHoverColor: string;
    taskbarOpacity: number;
  };
};

export type Setting = {
  taskbar: TaskBarConfig;
  desktop: DesktopConfig;
};
