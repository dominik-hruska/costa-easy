<template>
  <div class="stack">
    <Navigation />

    <AllVillas class="mb-120" />

    <Landscape />

    <AllActivities />

    <div>Reviews</div>
  </div>

  <WhatsAppContact />

  <Footer />
</template>

<script setup lang="ts">
import AllVillas from "./components/AllVillas.vue";
import Landscape from "./components/Landscape.vue";
import Footer from "./components/Footer.vue";
import Navigation from "./components/Navigation.vue";
import WhatsAppContact from "./components/WhatsAppContact.vue";
import AllActivities from "./components/AllActivities.vue";
</script>
