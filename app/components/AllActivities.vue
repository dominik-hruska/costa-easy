<template>
  <div class="container">
    <TextWithCtaSection
      class="mb-64"
      button
      title-before="Curated by locals. "
      title-highlight="Trusted"
      title-after=" by travelers."
      description="Make every day an adventure. From yoga in the jungle to surfing at sunrise — discover experiences that stay with you." />

    <div class="cards">
      <Card
        v-for="activity in homeActivityCards"
        :key="activity.title"
        v-bind="activity" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import Card from "./Card.vue";
import TextWithCtaSection from "./TextWithCtaSection.vue";
import { homeActivityCards } from "~/data/activities";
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
