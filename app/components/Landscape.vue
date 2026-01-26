<template>
  <div class="landscape">
    <img :src="LandscapeImg" alt="" />
  </div>
</template>

<script setup lang="ts">
import LandscapeImg from "~/assets/img/landscape.png";
</script>

<style lang="scss" scoped>
.landscape {
  width: 100%;
  height: pxToRem(487);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
