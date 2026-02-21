<template>
  <div class="container">
    <h2 class="h1">
      Leave the <span class="fw-600">planning to us</span> — just enjoy
      <span class="fw-600">Costa Rica</span>.
    </h2>

    <div class="cards">
      <Card
        v-for="property in homePropertyCards"
        :key="property.title"
        v-bind="property" />
    </div>

    <div class="cta">
      <AtomButton link="/properties">All villas</AtomButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Card from "./Card.vue";
import AtomButton from "./atoms/AtomButton.vue";
import { homePropertyCards } from "~/data/properties";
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
