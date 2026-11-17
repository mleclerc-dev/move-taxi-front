<template>
  <section class="team">
    <div class="pt-10 pb-15 bg-beige-100">
      <v-container>
        <h2 class="text-center text-lg-left">Notre équipe</h2>
      </v-container>
    </div>
    <v-container class="container-team">
      <v-row>
        <v-col cols="12" lg="6">
          <v-card color="white" flat>
            <v-row>
              <v-col cols="12" sm="5">
                <v-img class="mx-auto" max-width="300" src="/images/about/team-1.webp" alt="Chloé Guillemare, présidente de Move Taxi Moto" />
              </v-col>
              <v-col class="pt-0" cols="12" sm="7">
                <h3 class="title">Chloé Guillemare</h3>
                <h4 class="subtitle">Présidente</h4>
                <p class="description">
                  Ma passion pour l'entrepreneuriat a toujours été guidée par un
                  désir profond de résoudre les problèmes de mobilité. Avec Move
                  Taxi Moto, mon objectif est simple : offrir aux citadins une
                  alternative de transport rapide et pratique.
                </p>
                <div class="social-links">
                  <a href="https://www.linkedin.com/in/chlo%C3%A9-guillemare-0b867413b" target="_blank" rel="noopener noreferrer"><img src="/images/icons/linkedin.svg" alt="LinkedIn de Chloé Guillemare"/></a>
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
        <v-col cols="12" lg="6">
          <v-card color="white" flat>
            <v-row>
              <v-col cols="12" sm="5">
                <v-img class="mx-auto" max-width="300"  src="/images/about/team-2.webp" alt="Nicolas Leclerc, directeur général de Move Taxi Moto" />
              </v-col>
              <v-col class="pt-0" cols="12" sm="7">
                <h3 class="title">Nicolas Leclerc</h3>
                <h4 class="subtitle">Directeur général</h4>
                <p class="description">
                  Je suis un entrepreneur passionné par le monde de la moto et
                  fervent défenseur de la mobilité urbaine efficace. Mon
                  parcours professionnel m'a conduit à réaliser mon rêve : créer
                  une société de moto taxi qui réinvente la façon dont nous nous
                  déplaçons en ville.
                </p>
                <div class="social-links">
                  <a href="https://www.linkedin.com/in/nicolas-lclc" target="_blank" rel="noopener noreferrer"><img src="/images/icons/linkedin.svg" alt="LinkedIn de Nicolas Leclerc"/></a>
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.team {
  padding: 60px 0;

  .container-team {
    margin-top: -75px;
  }
  .bg-beige-100 {
    background: var(--beige-100, #f2eeef);
  }

  h2 {
    color: var(--gray-800, #27272a);
    /* text-5xl/Medium */
    font-family: "Gilda Display", sans-serif;
    font-size: 48px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%; /* 72px */
  }

  .v-card {
    padding: 20px;
    border: 1px solid var(--gray-400, #a1a1aa);

    h3 {
      color: #000;
      font-family: "Gilda Display", sans-serif;
      font-size: 30px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    h4 {
      color: #000;
      font-family: "Barlow", sans-serif;
      font-size: 24px;
      font-style: normal;
      font-weight: 300;
      line-height: 150%;
    }

    .description {
      color: #000;
      font-family: "Gilda Display", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
      padding-top: 25px;
    }

    .social-links {
      padding-top: 20px;
    }
  }
}
</style>
