<template>
  <section class="detail-map">
    <p class="title mb-8">{{ title }}</p>
    <p class="description">{{ description }}</p>

    <div class="map-frame">
      <iframe
        :src="embedUrl"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
        title="Property location map" />
    </div>

    <a
      class="open-map"
      :href="mapLink"
      target="_blank"
      rel="noopener noreferrer">
      Open in Google Maps
    </a>
  </section>
</template>

<script lang="ts" setup>
import type { DetailGoogleMapsProps } from "~/types/detail";

defineProps<DetailGoogleMapsProps>();
</script>

<style lang="scss" scoped>
.detail-map {
  border-top: pxToRem(1) solid color(grey-300);
  padding-top: space(24);
  margin-top: space(24);

  .title {
    font-size: pxToRem(18);
    font-weight: $font-weight-bold;
  }

  .description {
    color: color(grey-700);
    line-height: 1.4;
  }

  .map-frame {
    position: relative;
    border-radius: space(16);
    overflow: hidden;
    min-height: pxToRem(280);
    background: color(grey-200);
    padding-top: space(32);

    iframe {
      width: 100%;
      height: 100%;
      min-height: pxToRem(280);
      border: 0;
      display: block;
    }
  }

  .open-map {
    margin-top: space(12);
    display: inline-flex;
    color: color(grey-700);
    text-decoration: underline;
    text-underline-offset: pxToRem(3);
  }

  @include media-up(lg) {
    padding-top: space(32);
    margin-top: space(32);

    .map-frame,
    .map-frame iframe {
      min-height: pxToRem(360);
    }
  }
}
</style>
