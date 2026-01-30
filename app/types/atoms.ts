import type { RouteLocationRaw } from "vue-router";

export type AtomLinkProps = {
  to?: RouteLocationRaw | string;
  newWindow?: boolean;
  ariaLabel?: string;
  exactActiveClass?: string;
};

export type AtomButtonProps = {
  link?: RouteLocationRaw | string;
  newWindow?: boolean;
  type?: "button" | "submit" | "reset";
  secondary?: boolean;
};
