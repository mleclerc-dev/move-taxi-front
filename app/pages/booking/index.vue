<script setup lang="ts">
import GoogleMap from "~/components/shared/maps/GoogleMap.vue";

useSeoMeta({
  title: "Réserver un taxi moto à Paris",
  description: "Réservez votre taxi moto à Paris en quelques clics : estimation immédiate du prix, forfaits aéroports et gares, prise en charge à l'heure souhaitée.",
  ogTitle: "Réserver un taxi moto à Paris",
  ogDescription: "Réservez votre taxi moto à Paris en quelques clics : estimation immédiate du prix, forfaits aéroports et gares, prise en charge à l'heure souhaitée.",
});

// Fil d'Ariane structuré (les autres pages l'ont via leur héros)
useHead({
  script: [
    {
      type: "application/ld+json",
      key: "breadcrumb",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.movetaxi.fr/" },
          { "@type": "ListItem", position: 2, name: "Réservation", item: "https://www.movetaxi.fr/booking" },
        ],
      }),
    },
  ],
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

@media (min-width: 1024px) {
  // Carte de réservation superposée à la carte Google dans la même cellule de grille :
  // la zone s'agrandit si le formulaire s'allonge (aller-retour, devis) au lieu de déborder
  .booking {
    display: grid;
    grid-template-areas: "stack";
  }

  .booking > .map-wrapper,
  .booking > .floating-card {
    grid-area: stack;
  }

  .floating-card.v-card {
    position: relative;
    z-index: 8;
    align-self: start;
    justify-self: end;
    margin: var(--space-3) max(16px, calc((100vw - 1200px) / 2)) var(--space-3) 0;
  }
}

@media (max-width: 1023px) {
  .floating-card.v-card {
    position: relative;
    width: calc(100% - 2 * var(--space-2)) !important;
    margin: var(--space-2) auto;
  }
}
</style>
