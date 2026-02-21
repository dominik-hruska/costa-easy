<template>
  <section class="container pt-160 pb-120 stack">
    <TextWithCtaSection v-bind="heroIntro" />

    <div class="about-hero-gallery">
      <article
        v-for="image in heroGallery"
        :key="image.alt"
        class="about-hero-item"
        :class="image.size">
        <img :src="image.src" :alt="image.alt" />
      </article>
    </div>

    <AboutFeaturesSection class="py-64" />

    <TextWithCtaSection v-bind="rentalsIntro" />

    <div class="about-rentals-image">
      <img :src="LandscapeImg" alt="Costa Rica tropical coastline" />
    </div>

    <AboutStorySection />
  </section>
</template>

<script lang="ts" setup>
import AboutFeaturesSection from "~/components/AboutFeaturesSection.vue";
import AboutStorySection from "~/components/AboutStorySection.vue";
import TextWithCtaSection from "~/components/TextWithCtaSection.vue";
import FooterBgImg from "~/assets/img/footer-bg-img.jpg";
import JungleHideawayImg from "~/assets/img/jungle-hideaway.png";
import LandscapeImg from "~/assets/img/landscape.png";
import OceanBreezeImg from "~/assets/img/ocean-breeze-villa.png";

const pageTitle = "About Costa Easy | Your Local Costa Rica Travel Partner";
const pageDescription =
  "Learn about Costa Easy and our mission to make Costa Rica travel simple, authentic, and personalized through handpicked stays and experiences.";

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
});

const heroGallery = [
  {
    src: OceanBreezeImg,
    alt: "Relaxing seaside stay in Costa Rica",
    size: "wide",
  },
  {
    src: JungleHideawayImg,
    alt: "Lush rainforest experience in Costa Rica",
    size: "tall",
  },
  {
    src: FooterBgImg,
    alt: "Wellness atmosphere in a tropical setting",
    size: "tall",
  },
];

const heroIntro = {
  titleBefore: "Your Journey, ",
  titleHighlight: "Our Passion",
  titleAfter: ".",
  description:
    "At Costa Easy, we bring together handpicked stays, trusted locals, and meaningful experiences so your trip feels effortless, authentic, and truly yours.",
};

const rentalsIntro = {
  titleBefore: "Vacation Rentals in ",
  titleHighlight: "Costa Rica",
  titleAfter: ".",
  description:
    "Browse our collection of handpicked properties across Costa Rica's most beautiful locations.",
};
</script>

<style lang="scss" scoped>
  .about-hero-gallery {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: space(8);

    @include media-up(lg) {
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr);
      gap: space(16);
    }
  }

  .about-hero-item {
    border: space(4) solid color(grey-300);
    box-shadow: 0 #{pxToRem(2)} #{space(8)} 0 rgba(24, 29, 39, 0.1);
    overflow: hidden;
    border-radius: space(12);
    min-height: pxToRem(124);

  @include media-up(lg) {
    border-radius: space(24);
    min-height: pxToRem(360);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.about-rentals-image {
  position: relative;
  overflow: hidden;
  border-radius: space(24);
  background: color(grey-900);
  min-height: pxToRem(300);

  @include media-up(lg) {
    min-height: pxToRem(420);
  }

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    content: "";
    position: absolute;
    inset: auto 0 0 0;
    height: 45%;
    background: linear-gradient(
      180deg,
      rgba(4, 10, 21, 0) 0%,
      rgba(4, 10, 21, 0.78) 100%
    );
    pointer-events: none;
  }
}
</style>
