<template>
  <NuxtLink
    class="card"
    :to="href"
    :style="{ backgroundImage: `url(${image})` }">
    <div v-if="popular" class="btn-wrapper">
      <div class="btn-popular"><img :src="HeartIcon" alt="" /> Popular</div>
    </div>

    <div class="mask" aria-hidden="true"></div>

    <div class="content">
      <div class="meta">
        <h5 class="mb-4 title">{{ title }}</h5>
        <p>{{ location }}</p>
      </div>
      <div class="price">
        <h5 class="mb-4">
          {{ price }} <span class="night">{{ priceUnit }}</span>
        </h5>
        <p>{{ sleeps }}</p>
      </div>
    </div>

    <span class="learn-more">Learn more</span>
  </NuxtLink>
</template>

<script lang="ts" setup>
import { toRefs } from "vue";
import HeartIcon from "~/assets/icon/heart.svg";
import type { CardProps } from "~/types/components";

const props = withDefaults(defineProps<CardProps>(), {
  priceUnit: "night",
  popular: false,
  href: "/detail",
});

const { image, title, location, price, priceUnit, sleeps, popular, href } =
  toRefs(props);
</script>

<style lang="scss" scoped>
.card {
  --lift: #{pxToRem(10)};
  --learn-more-gap: #{pxToRem(32)};
  display: flex;
  flex-direction: column;
  min-height: pxToRem(320);
  position: relative;
  border-radius: pxToRem(40);
  background-size: cover;
  background-position: center;
  border: space(4) solid color(grey-300);
  box-shadow: 0 pxToRem(2) space(8) 0 rgba(24, 29, 39, 0.1);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.25s ease;
  overflow: hidden;

  .btn-wrapper {
    padding: space(16);
    align-self: flex-end;
    position: relative;
    z-index: 2;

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

  .mask {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 75%;
    z-index: 0;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(4, 10, 21, 0) 0%,
      rgba(4, 10, 21, 0.3) 55%,
      rgba(4, 10, 21, 0.6) 100%
    );
    backdrop-filter: blur(pxToRem(6));
    -webkit-backdrop-filter: blur(pxToRem(6));
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000 70%);
    -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000 70%);
    transition: background 0.25s ease;
  }

  .content {
    margin-top: auto;
    margin-bottom: 0;
    display: flex;
    justify-content: space-between;
    padding: space(24);
    gap: space(32);
    width: 100%;
    position: relative;
    z-index: 1;
    color: color(grey-100);
    transform: translateY(0);
    transition:
      transform 0.25s ease,
      margin-bottom 0.25s ease;
    text-shadow: 0 pxToRem(2) pxToRem(10) rgba(4, 10, 21, 0.35);

    .meta {
      flex: 1 1 auto;
      min-width: 0;
    }

    .title {
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .price {
      flex: 0 0 auto;
      text-align: end;

      .night {
        font-size: space(16);
        font-weight: $font-weight-regular;
      }

      h5 {
        white-space: nowrap;
      }
    }
  }

  .learn-more {
    position: absolute;
    left: space(24);
    bottom: space(24);
    z-index: 2;
    display: inline-block;
    text-decoration: underline;
    text-decoration-thickness: pxToRem(2);
    text-underline-offset: pxToRem(4);
    color: color(grey-100);
    opacity: 0;
    transform: translateY(pxToRem(10));
    transition:
      opacity 0.25s ease,
      transform 0.25s ease;
  }

  &:hover {
    border-color: color(blue-600);

    .content {
      transform: translateY(calc(-1 * var(--lift)));
      margin-bottom: var(--learn-more-gap);
    }

    .learn-more {
      opacity: 1;
      transform: translateY(0);
    }

    .mask {
      background: linear-gradient(
        180deg,
        rgba(color(blue-600), 0) 0%,
        rgba(color(blue-600), 0.45) 55%,
        rgba(color(blue-700), 0.75) 100%
      );
    }
  }
}
</style>
