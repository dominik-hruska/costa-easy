<template>
  <div class="layout">
    <Navigation />

    <main>
      <slot />
    </main>

    <WhatsAppContact />

    <Footer />
  </div>
</template>

<script setup lang="ts">
import Footer from "~/components/Footer.vue";
import Navigation from "~/components/Navigation.vue";
import WhatsAppContact from "~/components/WhatsAppContact.vue";
</script>
