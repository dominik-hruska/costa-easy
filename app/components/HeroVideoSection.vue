<template>
  <section class="hero-video">
    <div class="container">
      <div class="frame">
        <video
          class="video"
          :src="HeroVideo"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          aria-hidden="true" />

        <div class="copy">
          <h1 class="headline">
            <span class="line">Discover. Stay. Feel at home.</span>
            Explore Costa Rica the easy way.
          </h1>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import HeroVideo from "~/assets/video/video.mp4";
</script>

<style lang="scss" scoped>
.hero-video {
  padding-top: space(24);

  .frame {
    position: relative;
    overflow: hidden;
    border-radius: space(32);
    background: color(grey-900);
    aspect-ratio: 3 / 4;
    max-height: pxToRem(600);
    width: 100%;
  }

  .video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .frame::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background:
      linear-gradient(180deg, rgba(4, 10, 21, 0) 58.96%, #040a15 100%),
      linear-gradient(0deg, rgba(4, 10, 21, 0.5) 0%, rgba(4, 10, 21, 0.5) 100%);
    pointer-events: none;
    z-index: 1;
  }

  .copy {
    position: absolute;
    left: space(24);
    right: space(24);
    bottom: space(24);
    z-index: 2;
  }

  .headline {
    margin: 0;
    color: color(grey-100);
    font-size: clamp(#{pxToRem(28)}, 7vw, #{pxToRem(48)});
    font-weight: $font-weight-regular;
    line-height: 1.2;
  }

  .line {
    display: block;
  }

  @include media-up(lg) {
    padding-top: space(16);

    .frame {
      aspect-ratio: 16 / 9;
      max-height: none;
    }

    .copy {
      left: space(64);
      right: auto;
      bottom: space(96);
    }

    .headline {
      font-size: clamp(#{pxToRem(40)}, 4vw, #{pxToRem(64)});
    }
  }
}
</style>
