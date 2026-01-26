<template>
  <NuxtLink
    v-if="isNuxtLink"
    :to="to"
    :exact-active-class="exactActiveClass"
    :target="newWindow ? '_blank' : undefined"
    :rel="newWindow ? 'noopener' : undefined"
    :aria-label="ariaLabel">
    <slot />
  </NuxtLink>
  <a
    v-else-if="isHref"
    :href="href"
    :target="newWindow ? '_blank' : undefined"
    :rel="newWindow ? 'noopener' : undefined"
    :aria-label="ariaLabel">
    <slot />
  </a>
</template>

<script lang="ts" setup>
import { computed, toRefs } from "vue";
import type { AtomLinkProps } from "~/types/atoms";

const props = withDefaults(defineProps<AtomLinkProps>(), {
  exactActiveClass: "router-link-exact-active",
});

const isExternal = computed(() => {
  if (typeof props.to !== "string") {
    return false;
  }

  return (
    props.to.startsWith("http") ||
    props.to.startsWith("mailto:") ||
    props.to.startsWith("tel:")
  );
});

const isHash = computed(
  () => typeof props.to === "string" && props.to.startsWith("#"),
);

const isHref = computed(
  () => typeof props.to === "string" && (isExternal.value || isHash.value),
);

const isNuxtLink = computed(() => !!props.to && !isHref.value);

const href = computed(() => (typeof props.to === "string" ? props.to : ""));

const { to, newWindow, ariaLabel, exactActiveClass } = toRefs(props);
</script>
