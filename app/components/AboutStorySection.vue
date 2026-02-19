<template>
  <section class="about-story">
    <div class="media">
      <h3 class="title">CostaEasy was born from a simple idea</h3>

      <div class="images">
        <figure
          v-for="image in storyImages"
          :key="image.alt"
          class="image-item"
          :class="image.variant">
          <img
            :src="image.src"
            :alt="image.alt"
            loading="lazy"
            decoding="async" />
        </figure>
      </div>
    </div>

    <ul class="points">
      <li v-for="point in storyPoints" :key="point.label" class="point">
        <p class="label">{{ point.label }}</p>

        <p class="text">
          {{ point.before }}<span class="highlight">{{ point.highlight }}</span
          >{{ point.after }}
        </p>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import JungleHideawayImg from "~/assets/img/jungle-hideaway.png";
import OceanBreezeImg from "~/assets/img/ocean-breeze-villa.png";
import type { AboutStoryImage, AboutStoryPoint } from "~/types/components";

const storyImages: AboutStoryImage[] = [
  {
    src: OceanBreezeImg,
    alt: "Costa Rica lifestyle",
  },
  {
    src: JungleHideawayImg,
    alt: "Costa Easy local expert",
    variant: "portrait",
  },
];

const storyPoints: AboutStoryPoint[] = [
  {
    label: "finding",
    before:
      "Finding the perfect vacation rental in Costa Rica should be easy, not stressful. We know that ",
    highlight: "your vacation time is precious",
    after: ", and we're here to help you make the most of it.",
  },
  {
    label: "team",
    before: "Our ",
    highlight: "team of Costa Rica enthusiasts has spent years exploring",
    after:
      " this beautiful country, building relationships with property owners, and curating a collection of exceptional vacation rentals that we're proud to share with you.",
  },
  {
    label: "help",
    before:
      "Whether you're seeking adventure, relaxation, or a bit of both, we're here to ",
    highlight: "help you find your perfect home",
    after: " away from home in paradise.",
  },
];
</script>

<style lang="scss" scoped>
.about-story {
  display: grid;
  gap: space(32);

  @include media-up(lg) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    gap: space(160);
    align-items: start;
  }

  .media {
    display: grid;
    gap: space(24);
  }

  .title {
    color: color(grey-900);
    max-width: pxToRem(520);
    font-weight: $font-weight-medium;
  }

  .images {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: space(12);

    @include media-up(lg) {
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
      align-items: end;
      gap: space(24);
    }
  }

  .image-item {
    aspect-ratio: 4 / 5;
    overflow: hidden;
    border-radius: space(16);

    @include media-up(lg) {
      border-radius: space(24);
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .portrait {
    @include media-up(lg) {
      aspect-ratio: 1 / 1.2;
    }
  }

  .points {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: space(24);
  }

  .point {
    display: grid;
    grid-template-columns: pxToRem(72) minmax(0, 1fr);
    gap: space(16);
    align-items: start;

    @include media-up(lg) {
      grid-template-columns: pxToRem(140) minmax(0, 1fr);
      gap: space(24);
    }
  }

  .point + .point {
    border-top: pxToRem(1) solid color(grey-300);
    padding-top: space(24);
  }

  .label {
    color: color(grey-900);
    font-weight: $font-weight-semibold;
    font-size: pxToRem(18);

    @include media-up(lg) {
      font-size: pxToRem(20);
    }
  }

  .text {
    margin: 0;
    color: color(grey-600);
    font-size: pxToRem(18);
    font-weight: $font-weight-medium;
  }

  .highlight {
    color: color(blue-500);
    font-weight: $font-weight-semibold;
  }
}
</style>
