<template>
  <AtomLink
    v-if="link"
    :to="link"
    :new-window="newWindow"
    class="atom-button"
    :class="{ 'is-secondary': secondary }">
    <slot />
  </AtomLink>
  <button
    v-else
    class="atom-button"
    :class="{ 'is-secondary': secondary }"
    :type="type">
    <slot />
  </button>
</template>

<script lang="ts" setup>
import AtomLink from "./AtomLink.vue";
import type { AtomButtonProps } from "~/types/atoms";

const props = withDefaults(defineProps<AtomButtonProps>(), {
  type: "button",
  secondary: false,
});
</script>

<style lang="scss" scoped>
.atom-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: space(8);
  border-radius: space(48);
  border: pxToRem(1) solid color(blue-700);
  padding: space(12) pxToRem(70);
  background: color(blue-500);
  color: color(grey-200);
  box-shadow:
    0 #{pxToRem(-2)} #{pxToRem(2)} 0 color(blue-600) inset,
    0 0 0 #{pxToRem(2)} color(blue-700) inset,
    0 0 #{pxToRem(1)} #{pxToRem(2)} rgba(9, 0, 107, 0.2);
  transition: all 0.4s ease-in-out;
  cursor: pointer;
  font-weight: $font-weight-bold;
  width: 100%;
  text-align: center;

  @include media-up(lg) {
    width: auto;
  }

  &:hover {
    background: color(blue-700);
  }

  &.is-secondary {
    background: color(grey-200);
    border-color: color(grey-300);
    color: color(grey-900);
    box-shadow:
      0 #{pxToRem(-2)} #{pxToRem(2)} 0 #f5f5f5 inset,
      0 0 0 #{pxToRem(2)} #fafafa inset,
      0 0 #{pxToRem(1)} #{pxToRem(2)} #d5d7da;

    &:hover {
      background: color(blue-50);
      border-color: color(blue-600);
      box-shadow:
        0 #{pxToRem(-2)} #{pxToRem(2)} 0 color(blue-600) inset,
        0 0 0 #{pxToRem(2)} color(blue-700) inset,
        0 0 #{pxToRem(1)} #{pxToRem(2)} rgba(9, 0, 107, 0.2);
    }
  }
}
</style>
