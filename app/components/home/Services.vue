<template>
  <section>
    <v-container class="experience">
      <v-row>
        <v-col class="d-flex justify-center align-center" cols="12" lg="4" md="5">
          <h2 class="title mt-0">Bien plus qu'un simple moyen de transport</h2>
        </v-col>
        <v-col class="d-flex justify-center align-center" cols="12" lg="8" md="7">
          <p class="description">
            Nous mettons un point d'honneur à vous offrir une expérience de
            voyage luxueuse, où chaque instant est pensé pour votre
            satisfaction. Réservez dès maintenant et laissez-nous vous faire
            découvrir le véritable sens du service haut de gamme.
          </p>
        </v-col>
      </v-row>
    </v-container>
  </section>
  <section class="services">
    <v-container>
      <h2 class="title text-white text-center text-lg-left">
        Un service adapté à vos besoins
      </h2>
      <v-row class="my-7">
        <v-col cols="12" md="4">
          <v-card class="mx-auto pb-5" max-width="450">
            <v-card-text class="pb-0">
              <img src="/images/icons/currency-euro.svg" alt="" />
            </v-card-text>
            <v-card-title class="pt-0">Maîtrise</v-card-title>
            <v-card-text>
              Prix forfaitaires connus dès la commande.<br />
              Vous avez la possibilité d'annuler gratuitement votre commande
              jusqu'à 24 heures avant la prise en charge.
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" md="4">
          <v-card class="mx-auto pb-5" max-width="450">
            <v-card-text class="pb-0">
              <img src="/images/icons/clock.svg" alt="" />
            </v-card-text>
            <v-card-title class="pt-0">Rapidité</v-card-title>
            <v-card-text>
              Grâce à notre expertise en matière de gestion du trafic, nous
              anticipons précisément la durée de vos trajets. Vous n'avez plus à
              vous soucier des embouteillages ou des retards.
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" md="4">
          <v-card class="mx-auto pb-5" max-width="450">
            <v-card-text class="pb-0">
              <img
                src="/images/icons/shield-exclamation.svg"
                alt=""
              />
            </v-card-text>
            <v-card-title class="pt-0">Sécurité</v-card-title>
            <v-card-text>
              Tous nos chauffeurs moto sont des professionnels expérimentés. Les
              équipments de sécurité (casque, veste, gants, protection
              anti-pluie etc.) sont fournis par Move.
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.experience {
  background: var(--beige-100, #F2EEEF);
  padding: 30px; 
  margin-top: 50px;
  position: relative;
  z-index: 2;

  h2.title {
    color: var(--gray-800, #27272a);
    /* text-3xl/Medium */
    font-family: "Gilda Display", sans-serif;
    font-size: 28px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }

  p.description {
    color: var(--gray-800, #27272a);
    text-align: justify;
    /* text-xl/Regular */
    font-family: "Barlow", sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 300;
    line-height: 150%;
  }
}
.services {
  background: var(--gray-800, #27272a);
  margin-top: -90px;
  padding-top: 90px;
  z-index: 0;

  .v-card {
    padding: 10px;

    .v-card-title {
      font-family: "Gilda Display", sans-serif;
      font-size: 25px;
      font-style: normal;
      font-weight: 400;
      margin: 20px 0;
    }

    .v-card-subtitle,
    .v-card-text {
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }
}
</style>
