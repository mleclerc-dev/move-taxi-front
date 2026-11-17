<script setup lang="ts">
import GoogleMap from "~/components/shared/maps/GoogleMap.vue";

useSeoMeta({
  title: "Réserver un taxi moto à Paris",
  description: "Réservez votre taxi moto à Paris en quelques clics : estimation immédiate du prix, forfaits aéroports et gares, prise en charge à l'heure souhaitée.",
  ogTitle: "Réserver un taxi moto à Paris",
  ogDescription: "Réservez votre taxi moto à Paris en quelques clics : estimation immédiate du prix, forfaits aéroports et gares, prise en charge à l'heure souhaitée.",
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
.booking {
  position: relative;
}

// Carte de réservation alignée sur la grille du site
.floating-card {
  position: absolute;
  z-index: 8;
  top: var(--space-3);
  right: max(16px, calc((100vw - 1200px) / 2));
}

@media (max-width: 1023px) {
  .floating-card.v-card {
    position: relative;
    top: 0;
    right: 0;
    width: calc(100% - 2 * var(--space-2)) !important;
    margin: var(--space-2) auto;
  }
}
</style>
