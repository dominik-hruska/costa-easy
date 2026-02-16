<template>
  <div class="stack">
    <AllVillas class="mb-120" />

    <Landscape />

    <AllActivities />

    <div>Reviews</div>
  </div>
</template>

<script setup lang="ts">
import AllActivities from "~/components/AllActivities.vue";
import AllVillas from "~/components/AllVillas.vue";
import Landscape from "~/components/Landscape.vue";
</script>
