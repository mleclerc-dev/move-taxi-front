<script lang="ts" setup>
useSeoMeta({
  title: "Move taxi - Service de moto taxi à Paris - Tarifs",
  description: "Tarifs Move Taxi Moto : forfaits aéroports et gares, mise à disposition à l'heure et prix au kilomètre, connus dès la réservation.",
  ogTitle: "Move Taxi Moto - Tarifs",
  ogDescription: "Tarifs Move Taxi Moto : forfaits aéroports et gares, mise à disposition à l'heure et prix au kilomètre, connus dès la réservation.",
});
</script>

<template>
  <section class="hero-banner">
    <v-container>
      <v-row>
        <v-col cols="12" class="d-flex flex-column justify-center">
          <h2 class="hero-subtitle">Tarifs</h2>
          <h1 class="title hero-title">Nos forfaits</h1>
        </v-col>
      </v-row>
    </v-container>
  </section>
  <PricingMoveAirport />
  <PricingMoveTrainStation />
  <PricingMoveDisposal />
  <PricingPriceDetail />
</template>

<style lang="scss" scoped>
.hero-banner {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.37) 0%, rgba(0, 0, 0, 0.37) 100%)
    ),
    url("/images/pricing/banner.webp");
  min-height: 380px;
  background-size: cover;
  background-position: 50% 20%;

  .hero-subtitle {
    color: var(--white, #fff);
    font-family: "Barlow Condensed", sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 300;
    line-height: 150%;
    margin-top: 100px;
    text-transform: uppercase;
  }

  .hero-title {
    color: var(--white, #fff);
  }
}

@media (max-width: 960px) {
  .hero-banner {
    background-position: 40% 0%;
  }
  .title {
    color: var(--white, #fff);
    font-size: 35px;
  }
}
</style>
