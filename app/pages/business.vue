<script lang="ts" setup>
useSeoMeta({
  title: "Move taxi - Service de moto taxi à Paris - Business",
  description: "Move Taxi Moto pour les entreprises : déplacements professionnels rapides en moto taxi à Paris, facturation simplifiée et chauffeurs expérimentés.",
  ogTitle: "Move Taxi Moto - Business",
  ogDescription: "Move Taxi Moto pour les entreprises : déplacements professionnels rapides en moto taxi à Paris, facturation simplifiée et chauffeurs expérimentés.",
});

const redirectBooking = () => {
  const router = useRouter();
  const { booking } = useBooking();

  booking.value.type = "duration";

  router.push({ name: "booking" });
};
</script>

<template>
  <section class="hero-banner">
    <v-container>
      <v-row>
        <v-col cols="12" lg="6" class="d-flex flex-column justify-center">
          <h2 class="hero-subtitle">Mise à disposition</h2>
          <h1 class="title hero-title">
            Une couverture Moto Taxi dans toute l'Ile de France pour vos
            collaborateurs
          </h1>
          <v-btn @click="redirectBooking()" class="mt-5 btn"
            >Réservez votre mise à disposition</v-btn
          >
        </v-col>
        <v-col cols="12" lg="6" class="d-none d-lg-flex justify-end">
          <img src="/images/business/banner-2.webp" alt="Moto Move Taxi Moto en course dans Paris" />
        </v-col>
      </v-row>
    </v-container>
  </section>
  <BusinessOperation />
  <BusinessServices />
  <SharedSectionMoveProposal
    class="bg-beige-100 pb-10"
    title="Tous nos services"
  ></SharedSectionMoveProposal>
  <SharedSectionSupport>
    <template #title> Vous avez des questions sur nos services ? </template>
  </SharedSectionSupport>
</template>

<style lang="scss" scoped>
.hero-banner {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.27) 0%, rgba(0, 0, 0, 0.27) 100%)
    ),
    url("/images/business/banner.webp");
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
    margin-top: 60px;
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

.bg-beige-100 {
  background: var(
    --beige-50,
    linear-gradient(
      0deg,
      rgba(242, 238, 239, 0.4) 0%,
      rgba(242, 238, 239, 0.4) 100%
    ),
    #fff
  );
}

@media (max-width: 960px) {
  .hero-banner {
    background-position: 0% 0%;
  }
  .title {
    color: var(--white, #fff);
    font-size: 35px;
  }
}
</style>
