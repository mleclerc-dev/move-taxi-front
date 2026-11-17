<script setup lang="ts">
useSeoMeta({
  title: "Move taxi - Service de moto taxi à Paris - Accueil",
  description: "Move Taxi Moto, votre taxi moto à Paris et en Île-de-France : trajets vers les aéroports et les gares, mise à disposition, tarifs connus dès la réservation.",
  ogTitle: "Move Taxi Moto - Accueil",
  ogDescription: "Move Taxi Moto, votre taxi moto à Paris et en Île-de-France : trajets vers les aéroports et les gares, mise à disposition, tarifs connus dès la réservation.",
});
</script>

<template>
  <section class="hero-banner">
    <v-container>
      <v-row>
        <v-col
          cols="12"
          lg="6"
          md="4"
          class="d-none d-md-flex d-lg-flex flex-column justify-center"
        >
          <h2 class="hero-subtitle">
            Service de Taxi Moto à Paris et sur toute l'ile de France
          </h2>
          <h1 class="title hero-title">
            Redécouvrez la mobilité urbaine avec Move Taxi Moto !
          </h1>
        </v-col>
        <v-col cols="12" lg="6" md="8">
          <SharedBookingCard />
        </v-col>
      </v-row>
    </v-container>
  </section>
  <SharedSectionMoveProposal
    title="Ce que nous proposons"
  ></SharedSectionMoveProposal>
  <HomeServices />
  <HomeSteps />
  <SharedSectionReviews />
  <SharedSectionQuestions />
  <SharedSectionSupport
    ><template #title>
      Vous ne trouvez pas de réponses dans nos FAQ ?<br />
      N'hésitez pas à nous appeler
    </template></SharedSectionSupport
  >
</template>

<style lang="scss" scoped>
.hero-banner {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.37) 0%, rgba(0, 0, 0, 0.37) 100%)
    ),
    url("/images/home/banner.webp");
  min-height: 520px;
  background-size: cover;
  background-position: 50% 20%;

  .hero-subtitle {
    color: var(--white, #fff);
    font-family: "Barlow Condensed", sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 300;
    line-height: 150%;
    text-transform: uppercase;
  }

  .hero-title {
    color: var(--white, #fff);
  }
}

@media (max-width: 960px) {
  .hero-banner {
    background-position: 50% 50%;
  }
}
</style>
