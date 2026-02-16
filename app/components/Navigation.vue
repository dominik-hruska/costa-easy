<template>
  <div
    class="navigation"
    :class="{
      'is-hidden': !isNavVisible,
      'is-menu-open': isMenuOpen && isMobileView,
    }">
    <div class="container">
      <nav :class="{ 'is-open': isMenuOpen && isMobileView }">
        <div class="bar">
          <NuxtLink
            to="/"
            class="logo"
            aria-label="Costa Easy home"
            @click="closeMenu">
            <img :src="Logo" alt="Costa Easy logo" />
          </NuxtLink>

          <button
            class="toggle"
            :class="{ 'is-active': isMenuOpen }"
            type="button"
            aria-controls="primary-navigation"
            :aria-expanded="isMenuOpen ? 'true' : 'false'"
            :aria-label="toggleAriaLabel"
            @click="toggleMenu">
            <span class="toggle-icon" aria-hidden="true"></span>
          </button>
        </div>

        <ul
          id="primary-navigation"
          class="menu"
          :class="{ 'is-open': isMenuOpen && isMobileView }">
          <li v-for="item in navItems" :key="item.label">
            <NuxtLink
              :to="item.to"
              class="nav-link"
              @click="handleItemClick(item)">
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Logo from "~/assets/img/logo.svg";
import type {
  NavigationEmits,
  NavigationItem,
  NavigationProps,
} from "~/types/navigation";

const defaultItems: NavigationItem[] = [
  { label: "Properties", to: "/properties" },
  { label: "Activities", to: "/activities" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
const MOBILE_MEDIA_QUERY = "(max-width: 63.9375rem)";
const SCROLL_DELTA = 10;
const TOP_REVEAL_OFFSET = 24;
const HIDE_START_OFFSET = 140;
const HIDE_SCROLL_DISTANCE = 110;
const SHOW_SCROLL_DISTANCE = 42;

const props = defineProps<NavigationProps>();
const emit = defineEmits<NavigationEmits>();

const navItems = computed(() => props.items ?? defaultItems);
const isMenuOpen = ref(false);
const isMobileView = ref(false);
const isNavVisible = ref(true);
const toggleAriaLabel = computed(() =>
  isMenuOpen.value ? "Close navigation menu" : "Open navigation menu",
);
let lastScrollY = 0;
let scrollRafId: number | null = null;
let lastScrollDirection: -1 | 0 | 1 = 0;
let accumulatedScroll = 0;
let viewportQuery: MediaQueryList | null = null;

const setMenuState = (nextState: boolean) => {
  if (isMenuOpen.value === nextState) {
    return;
  }

  isMenuOpen.value = nextState;
  emit("toggle", nextState);
};

const toggleMenu = () => {
  setMenuState(!isMenuOpen.value);
};

const closeMenu = () => {
  if (!isMenuOpen.value) {
    return;
  }

  setMenuState(false);
};

const handleItemClick = (item: NavigationItem) => {
  emit("navigate", item);
  closeMenu();
};

const syncViewportState = (isMobile: boolean) => {
  isMobileView.value = isMobile;

  if (!isMobile) {
    closeMenu();
  }
};

const onViewportChange = (event: MediaQueryListEvent) => {
  syncViewportState(event.matches);
};

const syncNavVisibility = () => {
  const currentScrollY = window.scrollY || 0;
  const delta = currentScrollY - lastScrollY;

  if (isMenuOpen.value) {
    isNavVisible.value = true;
    lastScrollY = currentScrollY;
    lastScrollDirection = 0;
    accumulatedScroll = 0;
    return;
  }

  if (currentScrollY <= TOP_REVEAL_OFFSET) {
    isNavVisible.value = true;
    lastScrollY = currentScrollY;
    lastScrollDirection = 0;
    accumulatedScroll = 0;
    return;
  }

  if (Math.abs(delta) < SCROLL_DELTA) {
    lastScrollY = currentScrollY;
    return;
  }

  const currentDirection: -1 | 1 = delta > 0 ? 1 : -1;

  if (currentDirection !== lastScrollDirection) {
    accumulatedScroll = 0;
    lastScrollDirection = currentDirection;
  }

  accumulatedScroll += Math.abs(delta);

  if (
    currentDirection === 1 &&
    currentScrollY > HIDE_START_OFFSET &&
    accumulatedScroll >= HIDE_SCROLL_DISTANCE
  ) {
    isNavVisible.value = false;
    accumulatedScroll = 0;
  }

  if (currentDirection === -1 && accumulatedScroll >= SHOW_SCROLL_DISTANCE) {
    isNavVisible.value = true;
    accumulatedScroll = 0;
  }

  lastScrollY = currentScrollY;
};

const onWindowScroll = () => {
  if (scrollRafId !== null) {
    return;
  }

  scrollRafId = window.requestAnimationFrame(() => {
    syncNavVisibility();
    scrollRafId = null;
  });
};

watch(isMenuOpen, (isOpen) => {
  if (isOpen) {
    isNavVisible.value = true;
    lastScrollDirection = 0;
    accumulatedScroll = 0;
  }
});

onMounted(() => {
  viewportQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
  syncViewportState(viewportQuery.matches);

  viewportQuery.addEventListener("change", onViewportChange);

  lastScrollY = window.scrollY || 0;
  window.addEventListener("scroll", onWindowScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onWindowScroll);

  if (viewportQuery) {
    viewportQuery.removeEventListener("change", onViewportChange);
  }

  if (scrollRafId !== null) {
    window.cancelAnimationFrame(scrollRafId);
  }
});
</script>

<style lang="scss" scoped>
.navigation {
  position: fixed;
  top: space(16);
  left: 0;
  right: 0;
  z-index: 60;
  --nav-height: #{pxToRem(57)};
  --nav-radius: #{space(32)};
  --nav-border: rgba(233, 234, 235, 0.35);
  --nav-surface: rgba(4, 10, 21, 0.84);
  --menu-surface: rgba(4, 10, 21, 0.56);
  --nav-blur: #{space(8)};
  --menu-max-height: #{pxToRem(420)};
  transition:
    transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.36s ease;

  &.is-hidden {
    transform: translateY(calc(-100% - #{space(16)}));
    opacity: 0;
    pointer-events: none;
  }

  &.is-menu-open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }

  nav {
    position: relative;
    width: 100%;
    margin-inline: auto;
    max-width: pxToRem(860);
  }

  .bar {
    background: var(--nav-surface);
    backdrop-filter: blur(var(--nav-blur));
    -webkit-backdrop-filter: blur(var(--nav-blur));
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--nav-height);
    border: pxToRem(1) solid var(--nav-border);
    border-radius: var(--nav-radius);
    box-shadow: 0 space(8) space(24) rgba(4, 10, 21, 0.35);
    overflow: hidden;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    height: 100%;
    padding-inline: space(16);

    @include focus-ring(color(grey-100));

    img {
      display: block;
      width: auto;
      height: pxToRem(46);
    }
  }

  .toggle {
    width: var(--nav-height);
    height: 100%;
    border: 0;
    background: transparent;
    color: color(grey-100);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 3;
    overflow: hidden;
    cursor: pointer;
    transition: background-color 0.2s ease-in-out;

    @include focus-ring(color(grey-100));

    &.is-active {
      background: color(blue-500);
      box-shadow: inset 0 0 0 pxToRem(1) rgba(233, 234, 235, 0.12);
    }
  }

  .toggle-icon,
  .toggle-icon::before,
  .toggle-icon::after {
    content: "";
    display: block;
    width: pxToRem(22);
    height: pxToRem(2);
    border-radius: space(4);
    background: currentColor;
    transition:
      transform 0.25s ease-in-out,
      opacity 0.25s ease-in-out,
      background-color 0.25s ease-in-out;
  }

  .toggle-icon {
    position: relative;
  }

  .toggle-icon::before,
  .toggle-icon::after {
    position: absolute;
    left: 0;
  }

  .toggle-icon::before {
    top: pxToRem(-6);
  }

  .toggle-icon::after {
    top: pxToRem(6);
  }

  .menu {
    list-style: none;
    margin: 0;
    padding: 0;
    position: absolute;
    left: 0;
    right: 0;
    top: calc(100% - #{pxToRem(1)});
    border: pxToRem(1) solid var(--nav-border);
    border-top: 0;
    border-radius: 0 0 var(--nav-radius) var(--nav-radius);
    background: var(--menu-surface);
    backdrop-filter: blur(var(--nav-blur));
    -webkit-backdrop-filter: blur(var(--nav-blur));
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    pointer-events: none;
    transition:
      max-height 0.28s ease-in-out,
      opacity 0.2s ease-in-out;

    li + li {
      border-top: pxToRem(1) solid var(--nav-border);
    }

    &.is-open {
      max-height: var(--menu-max-height);
      opacity: 1;
      pointer-events: auto;
    }
  }

  .nav-link {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: space(16);
    text-align: center;
    color: color(grey-200);
    font-weight: $font-weight-medium;
    font-size: pxToRem(16);
    line-height: 1.2;
    background: transparent;
    transition:
      background-color 0.25s ease-in-out,
      color 0.25s ease-in-out;
    @include focus-ring(color(grey-100));

    &:focus-visible,
    &.router-link-active,
    &.router-link-exact-active {
      color: color(grey-100);
      background: rgba(233, 234, 235, 0.08);
    }
  }

  nav.is-open {
    .bar {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    .toggle-icon {
      background: transparent;
    }

    .toggle-icon::before {
      top: 0;
      transform: rotate(45deg);
    }

    .toggle-icon::after {
      top: 0;
      transform: rotate(-45deg);
    }
  }

  @include media-up(lg) {
    --nav-radius: #{pxToRem(40)};

    top: space(24);

    nav {
      display: flex;
      align-items: center;
      gap: space(32);
      height: var(--nav-height);
      padding-inline: space(12);
      border-radius: var(--nav-radius);
      border: pxToRem(1) solid rgba(4, 10, 21, 0.6);
      background: var(--nav-surface);
      backdrop-filter: blur(var(--nav-blur));
      -webkit-backdrop-filter: blur(var(--nav-blur));
      max-width: pxToRem(635);
    }

    .bar {
      height: 100%;
      border-radius: 0;
      border: 0;
      background: transparent;
      box-shadow: none;
      overflow: visible;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      padding: 0;
      align-items: center;
      flex: 0 0 auto;
    }

    .logo {
      padding-inline: space(8);
    }

    .toggle {
      display: none;
    }

    .menu {
      position: static;
      display: flex;
      align-items: center;
      gap: space(32);
      max-height: none;
      opacity: 1;
      overflow: visible;
      pointer-events: auto;
      border: 0;
      border-radius: 0;
      background: transparent;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      margin-left: auto;

      li + li {
        border-top: 0;
      }

      li {
        background: transparent;
      }
    }

    .nav-link {
      padding: space(8) space(16);
      border: pxToRem(1) solid transparent;
      border-radius: space(48);
      font-size: pxToRem(16);
      line-height: 1;
      white-space: nowrap;
      background: transparent;

      &:hover,
      &:focus-visible,
      &.router-link-active,
      &.router-link-exact-active {
        color: color(grey-100);
        background: rgba(233, 234, 235, 0.16);
        border-color: rgba(233, 234, 235, 0.4);
        box-shadow: 0 pxToRem(1) pxToRem(2) 0 rgba(245, 245, 245, 0.55) inset;
      }
    }
  }
}
</style>
