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

export type AtomTextInputProps = {
  modelValue?: string;
  id?: string;
  name?: string;
  label?: string;
  ariaLabel?: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "search" | "url" | "password";
  autocomplete?: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
};

export type AtomIconProps = {
  svg: string;
};
