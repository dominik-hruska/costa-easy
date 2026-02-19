<template>
  <div class="container">
    <h2 class="h1">
      Leave the <span class="fw-600">planning to us</span> — just enjoy
      <span class="fw-600">Costa Rica</span>.
    </h2>

    <div class="cards">
      <Card v-for="villa in villas" :key="villa.title" v-bind="villa" />
    </div>

    <div class="cta">
      <AtomButton link="/properties">All villas</AtomButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Card from "./Card.vue";
import AtomButton from "./atoms/AtomButton.vue";
import type { CardProps } from "~/types/components";
import JungleHideawayImg from "~/assets/img/jungle-hideaway.png";
import OceanBreezeImg from "~/assets/img/ocean-breeze-villa.png";

const villas: CardProps[] = [
  {
    image: OceanBreezeImg,
    title: "Ocean Breeze Villa",
    location: "Tamarindo & Nosare",
    price: "$250",
    priceUnit: "night",
    sleeps: "8 sleeps",
    badge: "Popular",
    href: "/detail",
  },
  {
    image: JungleHideawayImg,
    title: "Jungle Hideaway",
    location: "La Fortuna",
    price: "$180",
    priceUnit: "night",
    sleeps: "6 sleeps",
    href: "/detail",
  },
];
</script>

<style lang="scss" scoped>
h2 {
  color: color(blue-500);
  font-weight: $font-weight-regular;
  max-width: pxToRem(800);

  .fw-600 {
    font-weight: $font-weight-semibold;
  }
}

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

.cta {
  display: flex;
  justify-content: center;
}
</style>
