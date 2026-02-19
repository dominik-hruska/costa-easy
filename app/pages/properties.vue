<template>
  <section class="container pt-160 pb-120 stack">
    <TextWithCtaSection
      button
      title-before="Vacation Rentals in "
      title-highlight="Costa Rica"
      title-after="."
      description="Browse our collection of handpicked properties across Costa Rica's most beautiful locations." />

    <div class="cards">
      <div
        v-for="(villa, index) in displayedVillas"
        :key="`${villa.title}-${index}`"
        class="card-item">
        <Card v-bind="villa" />
      </div>
    </div>

    <div v-if="canShowMoreButton" class="cta">
      <AtomButton @click="showAllVillas">Others villas</AtomButton>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import AtomButton from "~/components/atoms/AtomButton.vue";
import Card from "../components/Card.vue";
import type { CardProps } from "~/types/components";
import TextWithCtaSection from "~/components/TextWithCtaSection.vue";
import JungleHideawayImg from "~/assets/img/jungle-hideaway.png";
import OceanBreezeImg from "~/assets/img/ocean-breeze-villa.png";

const DEFAULT_VISIBLE_VILLAS = 4;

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
  {
    image: JungleHideawayImg,
    title: "Jungle Hideaway",
    location: "La Fortuna",
    price: "$180",
    priceUnit: "night",
    sleeps: "6 sleeps",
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

const showAll = ref(false);
const displayedVillas = computed(() =>
  showAll.value ? villas : villas.slice(0, DEFAULT_VISIBLE_VILLAS),
);
const canShowMoreButton = computed(
  () => !showAll.value && villas.length > DEFAULT_VISIBLE_VILLAS,
);

const showAllVillas = () => {
  showAll.value = true;
};
</script>

<style lang="scss" scoped>
.cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: space(16);
  margin-bottom: space(32);

  @include media-up(lg) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: space(24);
    margin-bottom: space(64);
  }
}

.card-item {
  min-width: 0;

  @include media-up(lg) {
    &:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }

  :deep(.card) {
    height: 100%;
  }
}

.cta {
  display: flex;
  justify-content: center;
}
</style>
