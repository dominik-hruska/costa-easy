<template>
  <div class="wrapper">
    <h2>
      Curated by locals. <span class="highlighted-text">Trusted</span> by
      travelers.
    </h2>

    <div>
      <p class="mb-24">
        Make every day an adventure.From yoga in the jungle to surfing at
        sunrise — discover experiences that stay with you.
      </p>

      <AtomButton secondary>Get in touch</AtomButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AtomButton from "./atoms/AtomButton.vue";
</script>

<style lang="scss" scoped>
.wrapper {
  @include media-up(xl) {
    display: grid;
    grid-template-columns: pxToRem(460) minmax(0, pxToRem(600));
    justify-content: space-between;
  }

  h2 {
    color: color(grey-900);

    .highlighted-text {
      color: color(blue-500);
    }
  }

  p {
    color: color(grey-600);
    font-weight: $font-weight-medium;
    font-size: pxToRem(18);

    @include media-up(xl) {
      font-size: pxToRem(20);
    }
  }
}
</style>
