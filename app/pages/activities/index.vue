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
        v-for="(activity, index) in listingActivityCards"
        :key="`${activity.title}-${index}`"
        class="card-item">
        <Card v-bind="activity" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import Card from "~/components/Card.vue";
import TextWithCtaSection from "~/components/TextWithCtaSection.vue";
import { listingActivityCards } from "~/data/activities";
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
