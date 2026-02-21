<template>
  <section class="detail-info">
    <header class="header">
      <div class="headline">
        <h3>{{ property.title }}</h3>
        <p class="location">{{ property.location }}</p>
      </div>

      <div class="price">
        <h3 class="mb-0">{{ property.price }}</h3>
        <p class="mb-0 unit">{{ property.priceUnit }}</p>
      </div>
    </header>

    <ul class="stats">
      <li>
        <AtomIcon class="icon" :svg="PersonsIcon" />
        <span>Sleeps {{ property.sleeps }}</span>
      </li>
      <li>
        <AtomIcon class="icon" :svg="PersonsIcon" />
        <span>Bedrooms {{ property.bedrooms }}</span>
      </li>
      <li>
        <AtomIcon class="icon" :svg="PersonsIcon" />
        <span>Bathrooms {{ property.bathrooms }}</span>
      </li>
    </ul>

    <section class="block">
      <p class="title mb-8">About This Property</p>
      <p>{{ property.aboutPrimary }}</p>
    </section>

    <section class="block">
      <p class="title mb-24">Co toto ubytovani nabizi</p>
      <ul class="amenities">
        <li v-for="amenity in property.amenities" :key="amenity.label">
          <AtomIcon class="icon" :svg="PersonsIcon" />
          <span>{{ amenity.label }}</span>
        </li>
      </ul>
    </section>

    <section class="block">
      <p class="title mb-8">About This Property</p>
      <p>{{ property.aboutSecondary }}</p>
    </section>

    <section class="block">
      <p class="title mb-8">Dummy date</p>
      <p>{{ property.locationDescription }}</p>
    </section>
  </section>
</template>

<script lang="ts" setup>
import PersonsIcon from "~/assets/icon/persons.svg?raw";
import AtomIcon from "~/components/atoms/AtomIcon.vue";
import type { DetailInfoPropertiesProps } from "~/types/detail";

defineProps<DetailInfoPropertiesProps>();
</script>

<style lang="scss" scoped>
.detail-info {
  .header {
    display: grid;
    gap: space(16);
    margin-bottom: space(16);

    @include media-up(lg) {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: start;
      margin-bottom: space(24);
    }
  }

  .headline {
    .location {
      margin: 0;
      color: color(grey-900);
      font-size: pxToRem(20);
      font-weight: $font-weight-bold;
    }
  }

  .price {
    color: color(grey-900);

    .unit {
      font-size: pxToRem(14);
      font-weight: $font-weight-semibold;
    }
  }

  .stats {
    list-style: none;
    margin: 0 0 space(24);
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: space(16) space(24);

    li {
      display: inline-flex;
      align-items: center;
      gap: space(8);
      color: color(grey-900);
      font-size: space(16);
      font-weight: $font-weight-medium;
    }

    .icon {
      --icon-size: #{space(24)};
      flex: 0 0 auto;
    }
  }

  .block {
    border-top: pxToRem(1) solid color(grey-300);
    padding-top: space(24);
    margin-bottom: space(24);

    .title {
      font-size: pxToRem(18);
      font-weight: $font-weight-bold;
    }

    p {
      color: color(grey-700);
      line-height: 1.4;
    }
  }

  .amenities {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: space(12);

    @include media-up(lg) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: space(32);
      row-gap: space(16);
    }

    li {
      display: inline-flex;
      align-items: center;
      gap: space(12);
      color: color(grey-900);
      font-weight: $font-weight-medium;
    }

    .icon {
      --icon-size: #{space(24)};
      flex: 0 0 auto;
    }
  }

  @include media-up(lg) {
    .stats {
      margin-bottom: space(32);
      gap: space(24) space(32);
    }

    .block {
      padding-top: space(32);
      margin-bottom: space(32);
    }
  }
}
</style>
