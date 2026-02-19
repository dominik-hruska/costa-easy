<template>
  <section class="container pt-160 pb-120 stack">
    <TextWithCtaSection
      button
      title-before="Activities "
      title-highlight="&"
      title-after=" Experiences."
      description="Make your Costa Rica vacation unforgettable with these amazing activities and experiences" />

    <div class="cards">
      <div
        v-for="(activity, index) in activities"
        :key="`${activity.title}-${index}`"
        class="card-item">
        <Card v-bind="activity" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import Card from "../components/Card.vue";
import type { CardProps } from "~/types/components";
import TextWithCtaSection from "~/components/TextWithCtaSection.vue";
import JungleHideawayImg from "~/assets/img/jungle-hideaway.png";
import OceanBreezeImg from "~/assets/img/ocean-breeze-villa.png";

const activities: CardProps[] = [
  {
    image: OceanBreezeImg,
    title: "Jungle Yoga",
    location: "Nosara",
    price: "$120",
    priceUnit: "class",
    sleeps: "10 spots",
    badge: "2-3 hours",
    href: "/detail",
  },
  {
    image: JungleHideawayImg,
    title: "Ocean Wellness Massage",
    location: "Santa Teresa",
    price: "$95",
    priceUnit: "session",
    sleeps: "1-2 people",
    href: "/detail",
  },
  {
    image: OceanBreezeImg,
    title: "Volcano Hot Springs Experience",
    location: "La Fortuna",
    price: "$60",
    priceUnit: "entry",
    sleeps: "Unlimited",
    badge: "1/2 full day",
    href: "/detail",
  },
  {
    image: JungleHideawayImg,
    title: "Sunset Catamaran Cruise",
    location: "Tamarindo",
    price: "$140",
    priceUnit: "tour",
    sleeps: "20 spots",
    badge: "Half day",
    href: "/detail",
  },
  {
    image: OceanBreezeImg,
    title: "Rainforest Zipline Adventure",
    location: "Monteverde",
    price: "$85",
    priceUnit: "person",
    sleeps: "16 spots",
    badge: "3-4 hours",
    href: "/detail",
  },
];
</script>

<style lang="scss" scoped>
.cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: space(16);
  margin-bottom: space(32);

  @include media-up(lg) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: space(24);
    margin-bottom: space(64);
  }
}

.card-item {
  min-width: 0;

  @include media-up(lg) {
    grid-column: span 2;

    &:nth-last-child(-n + 2) {
      grid-column: span 3;
    }
  }

  :deep(.card) {
    height: 100%;
  }
}
</style>
