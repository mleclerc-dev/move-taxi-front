<template>
  <section class="steps">
    <v-container>
      <v-row class="my-7">
        <v-col cols="12" lg="5">
          <h3 class="title text-center text-lg-left">Comment ça marche ?</h3>
          <div class="step">
            <img src="/images/icons/ellipse.svg" alt="" />
            <span class="step-title">Réservez en toute simplicité</span>
            <div class="step-description">
              Commandez votre course en seulement 3 clics via notre site web
            </div>
          </div>
          <div class="step">
            <img src="/images/icons/ellipse.svg" alt="" />
            <span class="step-title">Laissez vous conduire</span>
            <div class="step-description">
              Nos chauffeurs professionnels prennent en charge le trajet jusqu'à
              destination
            </div>
          </div>
          <div class="step">
            <img src="/images/icons/ellipse.svg" alt="" />
            <span class="step-title">Arrivez en toute sérénité</span>
            <div class="step-description">
              Grâce à notre expertise en matière de gestion du trafic, nous
              anticipons précisément la durée de vos trajets et garantissons une
              arrivée à l'heure désirée
            </div>
          </div>
        </v-col>
        <v-col cols="12" lg="7">
          <div class="img-steps">
            <img class="step-1" src="/images/home/working-1.webp" alt="Passager à moto avec un chauffeur Move Taxi Moto" />
            <img class="d-none d-sm-flex step-2" src="/images/home/working-2.webp" alt="Arrivée à destination en moto taxi à La Défense" />
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss">
.steps {
  padding-bottom: 50px;
  padding-top: 20px;
  background: var(--beige-100, #f2eeef);

  .v-container {
    padding: 0 40px;

    h3 {
      font-size: 32px;
      padding-bottom: 20px;
    }

    .step {
      .step-title {
        margin-left: 24px;
        color: var(--gray-800, #27272a);
        font-family: "Gilda Display", sans-serif;
        font-size: 26px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%;
      }

      .step-description {
        color: var(--gray-800, #27272a);
        font-family: "Barlow", sans-serif;
        font-size: 16px;
        font-weight: 400;
        font-style: normal;
        line-height: 150%;
        margin-left: 7px;
        padding: 15px 35px;
        border-left: 3px solid #571019;
      }
    }

    .img-steps {
        display: flex;
        justify-content: center;
        margin-top: 30px;

      .step-1 {
        flex-shrink: 0;
        display: inline-flex;
        margin-bottom: 30px;
      }
      .step-2 {
        flex-shrink: 0;
        display: inline-flex;
        margin-left: 30px;
        margin-top: 30px;
      }
    }
  }
}
</style>
