<script setup lang="ts">
import GoogleMap from "~/components/shared/maps/GoogleMap.vue";

useSeoMeta({
  title: "Move taxi - Service de moto taxi à Paris - Réservation",
  description: "Réservez votre taxi moto à Paris en quelques clics : estimation immédiate du prix, prise en charge à l'heure souhaitée.",
  ogTitle: "Move Taxi Moto - Réservation",
  ogDescription: "Réservez votre taxi moto à Paris en quelques clics : estimation immédiate du prix, prise en charge à l'heure souhaitée.",
});
</script>

<template>
  <div class="booking">
    <h1 class="d-sr-only">Réserver votre taxi moto à Paris</h1>
    <SharedBookingCard class="floating-card" />
    <GoogleMap />
  </div>
</template>

<style lang="scss">
.floating-card {
  position: absolute;
  z-index: 8;
  right: 15px;
  top: 15px;
}

@media (max-width: 960px) {
  .floating-card {
    position: absolute;
    z-index: 8;
    left: 0;
    right: 0;
    top: calc(50% - 120px);
    overflow-y: auto;
  }
}
</style>
