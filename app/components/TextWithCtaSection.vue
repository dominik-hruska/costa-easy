<template>
  <div class="wrapper">
    <h2>
      {{ titleBefore }}<span class="highlighted-text">{{ titleHighlight }}</span
      >{{ titleAfter }}
    </h2>

    <div>
      <p class="mb-24">{{ description }}</p>

      <AtomButton :link="btnLink" secondary>{{ btnTitle }}</AtomButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { toRefs } from "vue";
import AtomButton from "./atoms/AtomButton.vue";
import type { TextWithCtaSectionProps } from "~/types/components";

const props = withDefaults(defineProps<TextWithCtaSectionProps>(), {
  btnTitle: "Get in touch",
  btnLink: "/contact",
});
const { titleBefore, titleHighlight, titleAfter, description, btnTitle, btnLink } =
  toRefs(props);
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
