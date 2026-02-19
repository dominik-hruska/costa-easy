<template>
  <section>
    <ul class="list">
      <li v-for="feature in features" :key="feature.title" class="item">
        <AtomIcon class="icon" :svg="feature.icon" />
        <p class="title">{{ feature.title }}</p>
        <p class="text">{{ feature.text }}</p>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import AtomIcon from "~/components/atoms/AtomIcon.vue";
import GuardIcon from "~/assets/icon/guard.svg?raw";
import HeartIcon from "~/assets/icon/heart.svg?raw";
import PersonsIcon from "~/assets/icon/persons.svg?raw";
import TimeIcon from "~/assets/icon/time.svg?raw";

const features = [
  {
    icon: HeartIcon,
    title: "Handpicked Properties",
    text: "Every property is personally vetted to ensure quality and comfort",
  },
  {
    icon: GuardIcon,
    title: "Secure Booking",
    text: "Your booking is protected with secure payment processing",
  },
  {
    icon: PersonsIcon,
    title: "Local Expertise",
    text: "Get insider tips and recommendations from our local team",
  },
  {
    icon: TimeIcon,
    title: "24/7 Support",
    text: "We're here to help before, during, and after your stay",
  },
];
</script>

<style lang="scss" scoped>
.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: space(24);

  @include media-up(lg) {
    display: flex;
    gap: space(32);
    align-items: flex-start;
  }

  .item {
    display: grid;
    grid-template-columns: space(32) minmax(0, 1fr);
    column-gap: space(12);
    row-gap: space(8);
    align-items: start;

    @include media-up(lg) {
      display: block;
      flex: 1 1 0;
      min-width: 0;
    }
  }

  .icon {
    --icon-size: #{space(32)};
    color: color(blue-500);
    margin-bottom: 0;

    @include media-up(lg) {
      --icon-size: #{space(48)};
      margin-bottom: space(16);
    }
  }

  .title {
    margin: 0;
    padding-bottom: 0;
    color: color(blue-500);
    font-size: pxToRem(20);
    font-weight: $font-weight-bold;

    @include media-up(lg) {
      padding-bottom: space(16);
    }
  }

  .text {
    margin: 0;
    grid-column: 2 / -1;
    color: color(grey-600);

    @include media-up(lg) {
      grid-column: auto;
      font-size: pxToRem(18);
    }
  }
}
</style>
