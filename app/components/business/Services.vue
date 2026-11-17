<template>
  <section class="services">
    <v-container>
      <v-row>
        <v-col class="d-flex justify-center justify-lg-end" cols="12" md="6">
          <img
            class="mt-10 d-none d-md-flex"
            width="500"
            src="/images/business/services.webp"
            alt="Chauffeur Move Taxi Moto prenant en charge un client professionnel"
          />
          <img
            class="d-md-none d-flex mt-5"
            width="450"
            src="/images/business/services.webp"
            alt="Chauffeur Move Taxi Moto prenant en charge un client professionnel"
          />
        </v-col>
        <v-col cols="12" md="6">
          <v-card class="mb-10" max-width="600">
            <v-card-subtitle class="text-label-medium text-uppercase">
              Chauffeurs
            </v-card-subtitle>
            <v-card-title>Des professionnels à votre service</v-card-title>
            <v-card-text>
              <p>
                Les chauffeurs de Move Taxi Moto sont des professionnels
                courtois et discrets, maîtrisant parfaitement la conduite et
                ayant une connaissance approfondie de Paris.
              </p>
              <p class="mt-5">
                Installé confortablement à l'arrière de nos Goldwing, vous
                apprécierez la capacité de votre chauffeur à éviter les
                embouteillages, vous permettant ainsi de vous détendre avant
                votre prochain rendez-vous.
              </p>
              <v-btn block to="/equipments/security" class="mt-8 btn"
                >En savoir plus sur nos équipements</v-btn
              >
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.services {
  margin-top: -80px;

  .v-card {
    margin-top: 100px;
    margin-left: -80px;
    padding: 50px;

    .v-card-title {
      color: var(--black, #000);
      font-family: "Gilda Display", sans-serif;
      font-size: 30px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
    .v-card-text {
      color: var(--black, #000);
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      padding-top: 20px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }

  @media (max-width: 960px) {
    .v-card {
      margin: 0 auto;
      padding: 30px;
    }
  }
}
</style>
