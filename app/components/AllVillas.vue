<template>
  <div class="container">
    <h1>
      Leave the <span class="fw-600">planning to us</span> — just enjoy
      <span class="fw-600">Costa Rica</span>.
    </h1>

    <card />
  </div>
</template>

<script lang="ts" setup>
import Card from "./Card.vue";
</script>

<style lang="scss" scoped>
h1 {
  color: color(blue-500);
  font-weight: $font-weight-regular;
  max-width: pxToRem(800);

  .fw-600 {
    font-weight: $font-weight-semibold;
  }
}
</style>
