<template>
  <div class="stack">
    <HeroVideoSection />

    <AllVillas class="mb-120" />

    <Landscape />

    <AllActivities />
  </div>
</template>

<script setup lang="ts">
import AllActivities from "~/components/AllActivities.vue";
import AllVillas from "~/components/AllVillas.vue";
import HeroVideoSection from "~/components/HeroVideoSection.vue";
import Landscape from "~/components/Landscape.vue";

const pageTitle = "Costa Easy | Vacation Rentals and Activities in Costa Rica";
const pageDescription =
  "Discover handpicked vacation rentals and curated activities across Costa Rica with Costa Easy. Plan your stay with trusted local support.";

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
});
</script>
