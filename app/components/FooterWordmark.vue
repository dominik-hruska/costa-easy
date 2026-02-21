<template>
  <div ref="wordmarkRef" class="footer-wordmark" aria-hidden="true">
    <div class="wordmark-inner">
      <span
        v-for="letter in wordmarkLetters"
        :key="letter.id"
        :style="{ '--letter-delay': letter.delay }"
        :class="['letter', { animated: isAnimated }]">
        {{ letter.value }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

const WORDMARK_TEXT = "COSTAEASY";
const LETTER_STAGGER_SECONDS = 0.12;
const OBSERVER_THRESHOLD = 0.4;

const wordmarkRef = ref<HTMLElement | null>(null);
const isAnimated = ref(false);
const wordmarkLetters = WORDMARK_TEXT.split("").map((value, index) => ({
  id: `${value}-${index}`,
  value,
  delay: `${index * LETTER_STAGGER_SECONDS}s`,
}));

let observer: IntersectionObserver | null = null;

const stopObserving = () => {
  observer?.disconnect();
  observer = null;
};

onMounted(() => {
  const element = wordmarkRef.value;

  if (!element) {
    return;
  }

  if (typeof IntersectionObserver === "undefined") {
    isAnimated.value = true;
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];

      if (!entry) {
        return;
      }

      if (
        !entry.isIntersecting ||
        entry.intersectionRatio < OBSERVER_THRESHOLD
      ) {
        return;
      }

      isAnimated.value = true;
      stopObserving();
    },
    { threshold: [0, OBSERVER_THRESHOLD, 1] },
  );

  observer.observe(element);
});

onUnmounted(stopObserving);
</script>

<style lang="scss" scoped>
.footer-wordmark {
  --wordmark-fallback: var(--color-accent, #{color(blue-400)});
  --wordmark-gradient: linear-gradient(
    182deg,
    #{rgba(color(blue-100), 0.98)} 2%,
    #{rgba(color(blue-300), 0.98)} 28%,
    #{rgba(color(blue-500), 1)} 63%,
    #{rgba(color(blue-700), 0.96)} 100%
  );
  width: 100%;
  margin: 0 0 space(24);
  padding: 0;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  font-size: clamp(#{pxToRem(40)}, 11vw, #{pxToRem(168)});
  white-space: nowrap;
  line-height: 1;
  text-align: center;
  font-weight: $font-weight-medium;
  color: var(--wordmark-fallback);

  @include media-up(xl) {
    margin-bottom: space(32);
  }

  .wordmark-inner {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding-bottom: 0.06em;
  }

  .letter {
    display: inline-block;
    color: inherit;
    opacity: 0;
    transform: translateY(-140%);
    backface-visibility: hidden;
    will-change: transform, opacity;
    text-shadow:
      0 #{pxToRem(10)} #{pxToRem(26)} rgba(color(blue-900), 0.35),
      0 0 #{pxToRem(18)} rgba(color(blue-300), 0.2);

    &.animated {
      animation: dropIn 1.25s cubic-bezier(0.22, 0.8, 0.2, 1) forwards;
      animation-delay: var(--letter-delay);
    }
  }

  @supports (-webkit-background-clip: text) or (background-clip: text) {
    .letter {
      background-image: var(--wordmark-gradient);
      background-repeat: no-repeat;
      background-size: 100% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }
}

@keyframes dropIn {
  0% {
    opacity: 0;
    transform: translateY(-140%);
    filter: blur(2px);
  }

  60% {
    opacity: 1;
    transform: translateY(-8%);
    filter: blur(0);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-wordmark {
    transform: none !important;

    .letter {
      opacity: 1 !important;
      transform: none !important;
      animation: none !important;
      filter: none !important;
    }
  }
}
</style>
