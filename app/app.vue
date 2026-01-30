<template>
  <div class="stack">
    <div>navigation</div>

    <AllVillas class="mb-120" />

    <Landscape />

    <div>Curated by locals.</div>

    <div>Reviews</div>
  </div>

  <WhatsAppContact />

  <Footer />
</template>

<script setup lang="ts">
import AllVillas from "./components/AllVillas.vue";
import Landscape from "./components/Landscape.vue";
import Footer from "./components/Footer.vue";
import WhatsAppContact from "./components/WhatsAppContact.vue";
</script>
