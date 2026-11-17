<script setup lang="ts">
useSeoMeta({
  title: "Move taxi - Service de moto taxi à Paris - À propos",
  description: "Découvrez Move Taxi Moto : une équipe de chauffeurs moto professionnels pour vos déplacements rapides et sûrs à Paris et en Île-de-France.",
  ogTitle: "Move Taxi Moto - À propos",
  ogDescription: "Découvrez Move Taxi Moto : une équipe de chauffeurs moto professionnels pour vos déplacements rapides et sûrs à Paris et en Île-de-France.",
});
</script>

<template>
  <section class="hero-banner">
    <v-container>
      <v-row>
        <v-col cols="12" lg="6" class="d-flex flex-column justify-center">
          <h2 class="hero-subtitle">À propos</h2>
          <h1 class="title hero-title">Le service avant tout</h1>
        </v-col>
        <v-col cols="12" lg="6" class="d-none d-lg-flex justify-end">
          <img src="/images/about/banner-2.webp" alt="L'équipe Move Taxi Moto" />
        </v-col>
      </v-row>
    </v-container>
  </section>
  <AboutServices />
  <AboutTeam />
  <SharedSectionReviews />
  <SharedSectionMoveProposal
    class="mb-10"
    title="Nos services"
  ></SharedSectionMoveProposal>
  <SharedSectionSupport
    ><template #title>
      Vous avez des questions sur nos services ?
    </template></SharedSectionSupport
  >
</template>

<style lang="scss" scoped>
.hero-banner {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.27) 0%, rgba(0, 0, 0, 0.27) 100%)
    ),
    url("/images/about/banner.webp");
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

  .btn {
    max-width: 300px;
  }

  img {
    position: absolute;
    width: 470px;
  }

  .hero-title {
    color: var(--white, #fff);
  }
}

@media (max-width: 960px) {
  .hero-banner {
    background-position: 25% 0%;
  }
  .title {
    color: var(--white, #fff);
    font-size: 35px;
  }
}
</style>
