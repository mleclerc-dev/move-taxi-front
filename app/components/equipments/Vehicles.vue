<template>
  <section class="vehicles">
    <v-container>
      <v-row>
        <v-col cols="12" lg="6">
          <h2>Honda Goldwing</h2>
          <p class="description">
            La Honda 1800 Golding est un modèle de moto qui incarne l’excellence
            en matière de sécurité, de confort, de praticité et de rapidité.
            Cette moto emblématique offre une expérience de conduite
            exceptionnelle grâce à ses caractéristiques haut de gamme.
          </p>
          <v-img
            class="d-xs-flex mt-10 d-sm-none"
            src="/images/equipments/vehicles/banner2.webp"
            alt="Moto de la flotte Move Taxi Moto"
          ></v-img>
        </v-col>
      </v-row>
    </v-container>
    <div class="hero-section">
      <v-container>
        <v-row class="align-center">
          <v-col cols="12">
            <p>
              La Goldwing 1800 se distingue par ses caractéristiques innovantes
              qui rehaussent le confort de conduite !
            </p>
          </v-col>
        </v-row>
      </v-container>
    </div>
    <v-container>
      <v-row>
        <v-col cols="12" lg="6">
          <p>
            Voyager à bord d'une Honda Goldwing 1800 est une expérience
            inégalée, grâce à ses atouts exceptionnels. Les enceintes passager
            offrent une qualité audio de premier ordre. La selle ergonomique
            assure un soutien optimal, tandis que le carénage complet et le
            pare-brise réglable réduisent les turbulences et les bruits du vent,
            pour une conduite paisible.
          </p>
        </v-col>
        <v-col cols="12" lg="6"
          ><p>
            De plus, la Goldwing 1800 est équipée d'une jupe de protection
            spéciale contre la pluie, le vent et les débris de la route. Vous
            pouvez ainsi voyager sereinement, quelles que soient les conditions
            météorologiques. Une expérience de conduite incomparable vous
            attend.
          </p></v-col
        >
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.vehicles {
  padding: 30px 0;

  .hero-section {
    margin: 50px 0;
    background: linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.65) 0%,
        rgba(0, 0, 0, 0.6) 100%
      ),
      url("/images/equipments/vehicles/hero-section.webp"),
      lightgray 50% / cover no-repeat;
    min-height: 350px;
    background-size: cover;
    background-position: 70% 40%;
    text-align: center;

    p {
      color: var(--white, #fff);
      font-family: "Gilda Display", sans-serif;
      font-size: 30px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 350px;
      max-width: 900px;
      margin: 0 auto;
      height: 350px;
    }
  }

  h2 {
    color: var(--gray-900, #18181b);
    font-family: "Gilda Display", sans-serif;
    font-size: 48px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    padding-bottom: 20px;
  }

  p {
    color: var(--black, #000);
    font-family: "Barlow", sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 300;
    line-height: 150%;
  }

  p.description {
    color: var(--black, #000);
    font-family: "Gilda Display", sans-serif;
    font-size: 22px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }
}
</style>
