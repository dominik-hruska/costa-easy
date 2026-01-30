<template>
  <div class="whatsapp">
    <button
      class="button button-desktop"
      type="button"
      :aria-expanded="showQr ? 'true' : 'false'"
      aria-label="Open WhatsApp QR code"
      @click="toggleQr"
    >
      <img class="icon" :src="WhatsAppImg" alt="WhatsApp" />
    </button>

    <AtomLink
      class="button button-mobile"
      :to="whatsappLink"
      new-window
      aria-label="Open WhatsApp"
    >
      <img class="icon" :src="WhatsAppImg" alt="WhatsApp" />
    </AtomLink>

    <div v-if="showQr" class="qr" role="dialog">
      <img class="qr-image" :src="QrCodeImg" alt="QR code for WhatsApp" />
      <span>Scan the QR code</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import AtomLink from "./atoms/AtomLink.vue";
import QrCodeImg from "~/assets/img/qr-code.png";
import WhatsAppImg from "~/assets/img/whatsapp.png";

const whatsappLink = "https://wa.me/50612345678";
const showQr = ref(false);

const toggleQr = () => {
  showQr.value = !showQr.value;
};
</script>

<style lang="scss" scoped>
.whatsapp {
  position: fixed;
  right: space(16);
  bottom: space(24);
  z-index: 20;

  @include media-up(md) {
    right: space(24);
  }

  .button {
    width: space(64);
    height: space(64);
    border-radius: 50%;
    border: none;
    background: transparent;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    cursor: pointer;

    .icon {
      width: 100%;
      height: 100%;
      display: block;
    }
  }

  .button-mobile {
    display: inline-flex;

    @include media-up(md) {
      display: none;
    }
  }

  .button-desktop {
    display: none;

    @include media-up(md) {
      display: inline-flex;
    }
  }

  .qr {
    position: absolute;
    right: 0;
    bottom: calc(100% + #{space(12)});
    width: pxToRem(200);
    padding: space(16);
    background: color(white);
    border-radius: pxToRem(16);
    box-shadow: 0 space(8) space(24) rgba(4, 10, 21, 0.2);
    display: none;
    gap: space(12);
    text-align: center;

    .qr-image {
      width: 100%;
      height: auto;
      display: block;
    }

    span {
      color: color(grey-700);
      font-size: pxToRem(14);
    }

    @include media-up(md) {
      display: grid;
    }
  }
}
</style>
