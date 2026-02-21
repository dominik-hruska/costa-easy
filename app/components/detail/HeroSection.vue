<template>
  <section class="detail-hero">
    <div ref="galleryRoot" class="detail-hero-gallery">
      <a
        v-for="(photo, index) in photos"
        :key="`${photo.src}-${index}`"
        class="hero-item pswp-item"
        :class="itemClass(index)"
        :href="photo.src"
        :data-pswp-width="photo.width"
        :data-pswp-height="photo.height">
        <img :src="photo.src" :alt="photo.alt" loading="lazy" decoding="async" />
      </a>

      <button class="counter" type="button" @click="openGallery(0)">
        1/{{ photos.length }}
      </button>

      <button class="view-all" type="button" @click="openGallery(0)">
        View all {{ photos.length }} photos
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import type {
  DetailHeroLightbox,
  DetailHeroSectionProps,
} from "~/types/detail";
import "photoswipe/style.css";

defineProps<DetailHeroSectionProps>();

const galleryRoot = ref<HTMLElement | null>(null);
let lightbox: DetailHeroLightbox | null = null;

const itemClass = (index: number) => {
  const classes = [
    "is-main",
    "is-top-left",
    "is-top-right",
    "is-bottom-left",
    "is-bottom-right",
  ];

  return classes[index] ?? "is-hidden";
};

const openGallery = (index: number) => {
  if (!lightbox) {
    return;
  }

  lightbox.loadAndOpen(index);
};

onMounted(async () => {
  if (!galleryRoot.value || !import.meta.client) {
    return;
  }

  const { default: PhotoSwipeLightbox } = await import("photoswipe/lightbox");
  const lightboxInstance = new PhotoSwipeLightbox({
    gallery: galleryRoot.value,
    children: "a.pswp-item",
    showHideAnimationType: "none",
    showAnimationDuration: 0,
    hideAnimationDuration: 0,
    pswpModule: () => import("photoswipe"),
  });

  lightboxInstance.init();
  lightbox = lightboxInstance;
});

onBeforeUnmount(() => {
  if (!lightbox) {
    return;
  }

  lightbox.destroy();
  lightbox = null;
});
</script>

<style lang="scss" scoped>
.detail-hero {
  .detail-hero-gallery {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    width: 100%;
    min-height: pxToRem(360);
    height: min(75vh, #{pxToRem(550)});
    max-height: pxToRem(550);
    overflow: hidden;
  }

  .hero-item {
    display: none;
    min-height: pxToRem(360);

    &.is-main {
      display: block;
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .counter {
    position: absolute;
    right: space(16);
    bottom: space(16);
    z-index: 2;
    border: 0;
    border-radius: space(16);
    padding: space(8) space(12);
    background: rgba(4, 10, 21, 0.72);
    color: color(grey-100);
    font-size: pxToRem(12);
  }

  .view-all {
    display: none;
  }
}

@include media-up(lg) {
  .detail-hero {
    .detail-hero-gallery {
      grid-template-columns: minmax(0, 1.45fr) repeat(2, minmax(0, 1fr));
      grid-template-rows: repeat(2, minmax(0, 1fr));
      gap: pxToRem(2);
      min-height: pxToRem(470);
      height: pxToRem(550);
      max-height: pxToRem(550);
    }

    .hero-item {
      display: block;
      min-height: 0;

      &.is-hidden {
        display: none;
      }

      &.is-main {
        grid-column: 1 / 2;
        grid-row: 1 / 3;
      }

      &.is-top-left {
        grid-column: 2 / 3;
        grid-row: 1 / 2;
      }

      &.is-top-right {
        grid-column: 3 / 4;
        grid-row: 1 / 2;
      }

      &.is-bottom-left {
        grid-column: 2 / 3;
        grid-row: 2 / 3;
      }

      &.is-bottom-right {
        grid-column: 3 / 4;
        grid-row: 2 / 3;
      }
    }

    .counter {
      display: none;
    }

    .view-all {
      position: absolute;
      right: space(24);
      bottom: space(24);
      z-index: 2;
      display: inline-flex;
      border: 0;
      border-radius: space(24);
      padding: space(8) space(16);
      background: rgba(4, 10, 21, 0.72);
      color: color(grey-100);
      cursor: pointer;
    }
  }
}
</style>
