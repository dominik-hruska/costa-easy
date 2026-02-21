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
import Card from "~/components/Card.vue";
import TextWithCtaSection from "~/components/TextWithCtaSection.vue";
import { listingPropertyCards } from "~/data/properties";

const pageTitle = "Vacation Rentals in Costa Rica | Costa Easy";
const pageDescription =
  "Explore handpicked Costa Rica vacation rentals, from jungle lodges to beachfront villas, with easy booking support from Costa Easy.";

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

const DEFAULT_VISIBLE_VILLAS = 4;

const showAll = ref(false);
const displayedVillas = computed(() =>
  showAll.value
    ? listingPropertyCards
    : listingPropertyCards.slice(0, DEFAULT_VISIBLE_VILLAS),
);
const canShowMoreButton = computed(
  () => !showAll.value && listingPropertyCards.length > DEFAULT_VISIBLE_VILLAS,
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
