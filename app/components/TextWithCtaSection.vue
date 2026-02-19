<template>
  <div class="wrapper" :class="{ 'no-button': !shouldRenderButton }">
    <h2>
      {{ titleBefore
      }}<span v-if="titleHighlight" class="highlighted-text">{{
        titleHighlight
      }}</span
      >{{ titleAfter }}
    </h2>

    <div>
      <p v-if="description" :class="descriptionSpacingClass">{{ description }}</p>

      <AtomButton
        v-if="shouldRenderButton"
        :link="resolvedButtonLink"
        secondary>
        {{ resolvedButtonTitle }}
      </AtomButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, toRefs } from "vue";
import AtomButton from "./atoms/AtomButton.vue";
import type { TextWithCtaSectionProps } from "~/types/components";

const props = withDefaults(defineProps<TextWithCtaSectionProps>(), {
  titleBefore: "",
  titleHighlight: "",
  titleAfter: "",
  description: "",
});
const {
  titleBefore,
  titleHighlight,
  titleAfter,
  description,
  btnTitle,
  btnLink,
} = toRefs(props);

const hasButtonContent = computed(() =>
  Boolean(props.btnTitle && props.btnLink),
);
const shouldRenderButton = computed(() =>
  props.button !== undefined ? props.button : hasButtonContent.value,
);
const descriptionSpacingClass = computed(() =>
  shouldRenderButton.value ? "mb-24" : "mb-8",
);
const resolvedButtonTitle = computed(() => btnTitle.value ?? "Get in touch");
const resolvedButtonLink = computed(() => btnLink.value ?? "/contact");
</script>

<style lang="scss" scoped>
.wrapper {
  @include media-up(xl) {
    display: grid;
    grid-template-columns: pxToRem(460) minmax(0, pxToRem(600));
    justify-content: space-between;
  }

  &.no-button {
    @include media-up(xl) {
      align-items: end;
    }
  }

  h2 {
    color: color(grey-900);

    @include media-up(xl) {
      margin-bottom: 0;
    }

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
