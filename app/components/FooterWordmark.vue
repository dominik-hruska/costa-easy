<template>
  <div
    ref="wordmarkRef"
    class="footer-wordmark"
    :class="{ 'is-pointer-active': isPointerActive }"
    aria-hidden="true"
    @pointerenter="onPointerEnter"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave">
    <div class="wordmark-inner">
      <span
        v-for="(letter, index) in wordmarkLetters"
        :key="letter.id"
        :style="getLetterStyle(index, letter.delay)"
        :class="['letter', { animated: isAnimated }]">
        <span class="glyph">{{ letter.value }}</span>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CSSProperties } from "vue";
import { onMounted, onUnmounted, ref } from "vue";

const WORDMARK_TEXT = "COSTAEASY";
const LETTER_STAGGER_SECONDS = 0.12;
const OBSERVER_THRESHOLD = 0.4;
const WAVE_STOP_THRESHOLD = 0.01;
const WAVE_FALLOFF = 6.2;
const WAVE_PROPAGATION = 14;
const WAVE_POINTER_SMOOTHING = 0.14;
const WAVE_BASE_AMPLITUDE = 0.8;
const WAVE_ENERGY_AMPLITUDE = 7.2;
const WAVE_SKEW_FACTOR = 0.12;
const WAVE_STRETCH_FACTOR = 0.022;
const WAVE_BLUR_FACTOR = 0.25;
const WAVE_MAX_BLUR = 2.6;
const WAVE_ENTER_ENERGY = 0.1;
const WAVE_MOVE_BASE_ENERGY = 0.03;
const WAVE_MOVE_SPEED_FACTOR = 9.5;
const LETTER_COUNT = WORDMARK_TEXT.length;

const wordmarkRef = ref<HTMLElement | null>(null);
const isAnimated = ref(false);
const isPointerActive = ref(false);
const prefersReducedMotion = ref(false);
const wordmarkLetters = WORDMARK_TEXT.split("").map((value, index) => ({
  id: `${value}-${index}`,
  value,
  delay: `${index * LETTER_STAGGER_SECONDS}s`,
}));
const letterWaveY = ref<number[]>(createWaveArray(0));
const letterWaveSkew = ref<number[]>(createWaveArray(0));
const letterWaveScale = ref<number[]>(createWaveArray(1));
const letterWaveBlur = ref<number[]>(createWaveArray(0));

let observer: IntersectionObserver | null = null;
let waveFrameId: number | null = null;
let reducedMotionQuery: MediaQueryList | null = null;

const pointerState = {
  active: false,
  pointerX: 0.5,
  targetX: 0.5,
  lastX: 0.5,
  lastTime: 0,
  energy: 0,
};

function createWaveArray(value: number) {
  return Array.from({ length: LETTER_COUNT }, () => value);
}

const resetWaveValues = () => {
  letterWaveY.value = createWaveArray(0);
  letterWaveSkew.value = createWaveArray(0);
  letterWaveScale.value = createWaveArray(1);
  letterWaveBlur.value = createWaveArray(0);
};

const stopObserving = () => {
  observer?.disconnect();
  observer = null;
};

const stopWaveLoop = () => {
  if (waveFrameId !== null) {
    cancelAnimationFrame(waveFrameId);
    waveFrameId = null;
  }
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const normalizePointerX = (event: PointerEvent) => {
  const currentTarget = event.currentTarget as HTMLElement | null;

  if (!currentTarget) {
    return 0.5;
  }

  const { left, width } = currentTarget.getBoundingClientRect();

  if (width <= 0) {
    return 0.5;
  }

  return clamp((event.clientX - left) / width, 0, 1);
};

const runWaveLoop = (timestamp: number) => {
  const nextWaveY = createWaveArray(0);
  const nextWaveSkew = createWaveArray(0);
  const nextWaveScale = createWaveArray(1);
  const nextWaveBlur = createWaveArray(0);

  pointerState.pointerX +=
    (pointerState.targetX - pointerState.pointerX) * WAVE_POINTER_SMOOTHING;

  pointerState.energy = pointerState.active
    ? clamp(pointerState.energy * 0.965, 0, 1)
    : pointerState.energy * 0.93;

  if (!pointerState.active && pointerState.energy < WAVE_STOP_THRESHOLD) {
    resetWaveValues();
    stopWaveLoop();
    return;
  }

  const phase = timestamp * 0.016;
  const amplitude =
    WAVE_BASE_AMPLITUDE + pointerState.energy * WAVE_ENERGY_AMPLITUDE;

  for (let index = 0; index < LETTER_COUNT; index += 1) {
    const letterPosition =
      LETTER_COUNT > 1 ? index / (LETTER_COUNT - 1) : pointerState.pointerX;
    const distance = Math.abs(letterPosition - pointerState.pointerX);
    const influence = Math.exp(-distance * WAVE_FALLOFF);
    const waveOffset = phase - distance * WAVE_PROPAGATION;
    const verticalShift = Math.sin(waveOffset) * amplitude * influence;
    const skew =
      Math.cos(waveOffset * 0.82) * amplitude * WAVE_SKEW_FACTOR * influence;
    const stretch =
      1 + Math.sin(waveOffset * 1.12) * WAVE_STRETCH_FACTOR * influence;
    const blur = clamp(
      Math.abs(verticalShift) * WAVE_BLUR_FACTOR + pointerState.energy * 0.15,
      0,
      WAVE_MAX_BLUR,
    );

    nextWaveY[index] = verticalShift;
    nextWaveSkew[index] = skew;
    nextWaveScale[index] = stretch;
    nextWaveBlur[index] = blur;
  }

  letterWaveY.value = nextWaveY;
  letterWaveSkew.value = nextWaveSkew;
  letterWaveScale.value = nextWaveScale;
  letterWaveBlur.value = nextWaveBlur;
  waveFrameId = requestAnimationFrame(runWaveLoop);
};

const startWaveLoop = () => {
  if (waveFrameId !== null || prefersReducedMotion.value) {
    return;
  }

  waveFrameId = requestAnimationFrame(runWaveLoop);
};

const getLetterStyle = (index: number, delay: string): CSSProperties => ({
  "--letter-delay": delay,
  "--wave-y": `${letterWaveY.value[index] ?? 0}px`,
  "--wave-skew": `${letterWaveSkew.value[index] ?? 0}deg`,
  "--wave-scale": `${letterWaveScale.value[index] ?? 1}`,
  "--wave-blur": `${letterWaveBlur.value[index] ?? 0}px`,
});

const onPointerEnter = (event: PointerEvent) => {
  if (prefersReducedMotion.value) {
    return;
  }

  pointerState.active = true;
  isPointerActive.value = true;
  pointerState.targetX = normalizePointerX(event);
  pointerState.pointerX = pointerState.targetX;
  pointerState.lastX = pointerState.targetX;
  pointerState.lastTime = performance.now();
  pointerState.energy = clamp(pointerState.energy + WAVE_ENTER_ENERGY, 0, 1);
  startWaveLoop();
};

const onPointerMove = (event: PointerEvent) => {
  if (prefersReducedMotion.value) {
    return;
  }

  const nextPointerX = normalizePointerX(event);
  const now = performance.now();
  const deltaTime = Math.max(now - pointerState.lastTime, 16);
  const speed = Math.abs(nextPointerX - pointerState.lastX) / deltaTime;

  pointerState.active = true;
  isPointerActive.value = true;
  pointerState.targetX = nextPointerX;
  pointerState.lastX = nextPointerX;
  pointerState.lastTime = now;
  pointerState.energy = clamp(
    pointerState.energy +
      speed * WAVE_MOVE_SPEED_FACTOR +
      WAVE_MOVE_BASE_ENERGY,
    WAVE_MOVE_BASE_ENERGY,
    1,
  );

  startWaveLoop();
};

const onPointerLeave = () => {
  pointerState.active = false;
  isPointerActive.value = false;
};

const onReducedMotionChange = (event: MediaQueryListEvent) => {
  prefersReducedMotion.value = event.matches;

  if (!event.matches) {
    return;
  }

  pointerState.active = false;
  isPointerActive.value = false;
  pointerState.energy = 0;
  stopWaveLoop();
  resetWaveValues();
};

onMounted(() => {
  const element = wordmarkRef.value;

  if (!element) {
    return;
  }

  if (typeof IntersectionObserver === "undefined") {
    isAnimated.value = true;
  } else {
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
  }

  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return;
  }

  reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  prefersReducedMotion.value = reducedMotionQuery.matches;
  reducedMotionQuery.addEventListener("change", onReducedMotionChange);
});

onUnmounted(() => {
  stopObserving();
  stopWaveLoop();
  reducedMotionQuery?.removeEventListener("change", onReducedMotionChange);
  reducedMotionQuery = null;
});
</script>

<style lang="scss" scoped>
.footer-wordmark {
  --wordmark-fallback: var(--color-accent, #{color(blue-400)});
  --wordmark-gradient: linear-gradient(
    186deg,
    #{rgba(color(white), 0.98)} 0%,
    #{rgba(color(blue-100), 0.96)} 18%,
    #{rgba(color(blue-400), 0.98)} 48%,
    #{rgba(color(blue-600), 0.95)} 78%,
    #{rgba(color(grey-900), 0.58)} 100%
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
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;

  @include media-up(xl) {
    margin-bottom: space(32);
  }

  .wordmark-inner {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding-bottom: 0.06em;
  }

  @media (hover: hover) and (pointer: fine) {
    cursor: grab;
  }

  &.is-pointer-active {
    cursor: grabbing;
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

    .glyph {
      display: inline-block;
      transform: translate3d(0, var(--wave-y, 0), 0)
        skewX(var(--wave-skew, 0deg)) scaleY(var(--wave-scale, 1));
      filter: blur(var(--wave-blur, 0px));
      transform-origin: center bottom;
      will-change: transform, filter;
      transition:
        transform 120ms ease-out,
        filter 180ms ease-out;
    }
  }

  @supports (-webkit-background-clip: text) or (background-clip: text) {
    .glyph {
      background-image: var(--wordmark-gradient);
      background-repeat: no-repeat;
      background-size: 100% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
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

      .glyph {
        transform: none !important;
        filter: none !important;
      }
    }
  }
}
</style>
