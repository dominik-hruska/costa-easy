<template>
  <span class="atom-icon" aria-hidden="true" v-html="svg" />
</template>

<script lang="ts" setup>
import type { AtomIconProps } from "~/types/atoms";

defineProps<AtomIconProps>();
</script>

<style lang="scss" scoped>
.atom-icon {
  --icon-size: #{pxToRem(24)};
  display: inline-flex;
  width: var(--icon-size);
  height: var(--icon-size);
  color: inherit;
  flex-shrink: 0;

  :deep(svg) {
    width: 100%;
    height: 100%;
    display: block;
    color: inherit;
  }
}
</style>
