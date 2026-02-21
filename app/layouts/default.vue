<template>
  <div class="layout">
    <Navigation />

    <main>
      <slot />
    </main>

    <WhatsAppContact v-if="showGlobalWhatsapp" />

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import Footer from "~/components/Footer.vue";
import Navigation from "~/components/Navigation.vue";
import WhatsAppContact from "~/components/WhatsAppContact.vue";

const route = useRoute();
const showGlobalWhatsapp = computed(
  () => route.meta.showGlobalWhatsapp !== false,
);
</script>
