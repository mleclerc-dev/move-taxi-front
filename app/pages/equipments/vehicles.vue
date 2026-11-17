<script lang="ts" setup>
useSeoMeta({
  title: "Move taxi - Service de moto taxi à Paris - Véhicules",
  description: "La flotte Move Taxi Moto : des motos confortables et entretenues, adaptées au transport de passagers à Paris.",
  ogTitle: "Move Taxi Moto - Véhicules",
  ogDescription: "La flotte Move Taxi Moto : des motos confortables et entretenues, adaptées au transport de passagers à Paris.",
});
</script>

<template>
  <section class="hero-banner">
    <v-container>
      <v-row>
        <v-col
          cols="12"
          lg="6"
          class="hero-section d-flex flex-column justify-center"
        >
          <h2 class="hero-subtitle">Équipements</h2>
          <h1 class="title hero-title">Véhicules</h1>
        </v-col>
        <v-col cols="12" lg="6" class="d-none d-lg-flex justify-end">
          <img
            src="/images/equipments/vehicles/banner2.webp"
            alt="Équipements de sécurité fournis aux passagers"
          />
        </v-col>
      </v-row>
    </v-container>
  </section>
  <EquipmentsVehicles />
  <SharedSectionMoveProposal
    class="mb-10"
    title="Nos services"
  ></SharedSectionMoveProposal>
  <SharedSectionSupport>
    <template #title>
      Vous avez des questions sur nos services ?
    </template></SharedSectionSupport
  >
</template>

<style lang="scss" scoped>
.hero-banner {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.27) 0%, rgba(0, 0, 0, 0.27) 100%)
    ),
    url("/images/equipments/vehicles/banner.webp");
  height: 350px;
  background-size: cover;
  background-position: 50% 20%;

  .hero-subtitle {
    color: var(--white, #fff);
    font-family: "Barlow Condensed", sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 300;
    line-height: 150%;
    position: absolute;
    top: 100px;
    text-transform: uppercase;
  }

  img {
    max-height: 470px;
  }

  .hero-title {
    top: 120px;
    position: absolute;
    color: var(--white, #fff);
  }
}

@media (max-width: 960px) {
  .hero-banner {
    background-position: 35% 0%;
  }
  .title {
    color: var(--white, #fff);
    font-size: 35px;
  }
}
</style>
