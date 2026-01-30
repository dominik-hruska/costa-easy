<template>
  <div class="container">
    <TextWithCtaSection class="mb-64" />

    <div class="cards">
      <Card
        v-for="acitivity in activities"
        :key="acitivity.title"
        v-bind="acitivity" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import TextWithCtaSection from "./TextWithCtaSection.vue";
import Card from "./Card.vue";
import type { CardProps } from "~/types/components";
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
    popular: true,
    href: "/detail",
  },
  {
    image: JungleHideawayImg,
    title: "Ocean Wellness Massage",
    location: "Santa Teresa",
    price: "$95",
    priceUnit: "session",
    sleeps: "1–2 people",
    popular: false,
    href: "/detail",
  },
  {
    image: OceanBreezeImg,
    title: "Volcano Hot Springs Experience",
    location: "La Fortuna",
    price: "$60",
    priceUnit: "entry",
    sleeps: "Unlimited",
    popular: true,
    href: "/detail",
  },
];
</script>

<style lang="scss" scoped>
.cards {
  display: flex;
  flex-direction: column;
  gap: space(16);
  margin-bottom: space(32);

  @include media-up(lg) {
    flex-direction: row;
    gap: space(24);
    margin-bottom: space(64);
  }

  &:deep(.card) {
    flex: 1 1 0;
    min-width: 0;
  }
}
</style>
