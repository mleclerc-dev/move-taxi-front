<script setup lang="ts">
const { prices } = usePrice();
</script>

<template>
  <section class="price-detail">
    <v-container class="bg-brand">
      <div class="informations">
        <h2 class="px-2">Informations utiles</h2>
        <v-row class="mt-5">
          <v-col class="px-5" cols="12" lg="4">
            <h3>Hors forfaits</h3>
            <ul class="mt-5">
              <li>
                Kilomètre supplémentaire
                <span class="float-right"
                  >{{
                    prices.setting_prices?.additional_kilometer
                  }}&nbsp;€</span
                >
              </li>
              <li>
                Heure supplémentaire
                <span class="float-right"
                  >{{ prices.setting_prices?.additional_hour }}&nbsp;€</span
                >
              </li>
            </ul>
          </v-col>
          <v-col class="px-5" cols="12" lg="8">
            <h3>Majoration</h3>
            <ul class="pt-5">
              <li>
                Retard de 10 minutes offert puis 1€ / min sauf attentes aéroports
                et gares
              </li>
              <li>
                Samedi, dimanche et jours ferié
                <span class="float-right">
                  +{{ prices.setting_prices?.weekend_holiday_surcharge_rate }}%
                </span>
              </li>
              <li>
                Réservation 1h avant la prise en charge
                <span class="float-right"
                  >+{{
                    prices.setting_prices?.late_booking_surcharge_rate
                  }}%</span
                >
              </li>
              <li>
                Nuit (de 21h à 7h)
                <span class="float-right">
                  +{{ prices.setting_prices?.night_surcharge_rate }}%
                </span>
              </li>
            </ul>
          </v-col>
        </v-row>
        <v-row class="mt-5">
          <v-col cols="12"><h3>Paiement</h3></v-col>
        </v-row>
        <v-row class="my-5">
          <v-col cols="12" lg="4"
            ><p>
              Paiement CB sur place, espèces où virement pour l’offre Business
            </p>
          </v-col>
          <v-col cols="12" lg="4">
            <p>
              Nous contacter pour en savoir plus sur notre service de transport
              de colis
            </p>
          </v-col>
          <v-col cols="12" lg="4">
            <p>Base hors taxe du transport de personnes avec TVA 10%</p>
          </v-col>
        </v-row>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.price-detail {
  .bg-brand {
    background: var(--brand-950, #3d0b11);
  }

  .informations {
    color: var(--white, #fff);
    padding: 20px 50px;

    h2 {
      font-family: "Gilda Display", sans-serif;
      color: var(--white, #fff);
      font-size: 36px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    h3 {
      color: var(--white, #fff);
      font-family: "Gilda Display", sans-serif;
      font-size: 30px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    p {
      color: var(--white, #fff);
      font-family: "Barlow", sans-serif;
      font-size: 18px;
      padding: 10px 0;
      font-style: normal;
      font-weight: 300;
      line-height: 150%;
    }

    ul li {
      color: var(--white, #fff);
      font-family: "Barlow", sans-serif;
      font-size: 18px;
      padding: 10px 0;
      font-style: normal;
      font-weight: 300;
      line-height: 150%;
      border-bottom: 1px solid rgba(255, 255, 255, 0.18);
    }
  }
}
</style>
