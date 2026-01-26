<template>
  <div class="card" :style="{ backgroundImage: `url(${CardImg})` }">
    <div class="btn-wrapper">
      <div class="btn-popular"><img :src="HeartIcon" alt="" /> Popular</div>
    </div>

    <div class="content">
      <div class="meta">
        <h5 class="mb-4">Ocean Breeze Villa</h5>
        <p>Tamarindo & Nosare</p>
      </div>
      <div class="price">
        <h5 class="mb-4">$ 250 <span>night</span></h5>
        <p>8 sleeps</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import CardImg from "~/assets/img/ocean-breeze-villa.png";
import HeartIcon from "~/assets/icon/heart.svg";
</script>

<style lang="scss" scoped>
.card {
  display: flex;
  flex-direction: column;
  min-height: pxToRem(320);
  border-radius: pxToRem(40);
  background-size: cover;
  background-position: center;
  border: space(4) solid color(grey-300);
  box-shadow: 0 pxToRem(2) space(8) 0 rgba(24, 29, 39, 0.1);

  .btn-wrapper {
    padding: space(16);
    align-self: flex-end;

    .btn-popular {
      display: inline-flex;
      gap: space(8);
      padding: space(8) space(24);
      align-items: center;
      color: color(grey-700);
      font-weight: $font-weight-semibold;
      border-radius: pxToRem(40);
      border: pxToRem(1) solid color(grey-100);
      background: linear-gradient(
        95deg,
        #f5f5f5 0%,
        rgba(245, 245, 245, 0.6) 65.1%,
        rgba(245, 245, 245, 0.8) 100%
      );
    }
  }

  .content {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    padding: space(24);
    gap: space(32);
    width: 100%;
    position: relative;
    isolation: isolate;
    color: color(grey-100);
    border-bottom-left-radius: pxToRem(40);
    border-bottom-right-radius: pxToRem(40);
    overflow: hidden;
    background: linear-gradient(
      180deg,
      rgba(4, 10, 21, 0) 0%,
      rgba(4, 10, 21, 0.35) 55%,
      rgba(4, 10, 21, 0.55) 100%
    );

    &::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 0;
      backdrop-filter: blur(pxToRem(6));
      -webkit-backdrop-filter: blur(pxToRem(6));
      mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000 70%);
      -webkit-mask-image: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0) 0%,
        #000 70%
      );
      pointer-events: none;
      background: rgba(4, 10, 21, 0.28);
    }

    > * {
      position: relative;
      z-index: 1;
    }

    .price {
      text-align: end;
    }
  }
}
</style>
