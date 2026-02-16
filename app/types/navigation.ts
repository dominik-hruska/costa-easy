import type { RouteLocationRaw } from "vue-router";

export type NavigationItem = {
  label: string;
  to: RouteLocationRaw;
};

export type NavigationProps = {
  items?: NavigationItem[];
};

export type NavigationEmits = {
  (event: "toggle", isOpen: boolean): void;
  (event: "navigate", item: NavigationItem): void;
};
