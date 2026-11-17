<script setup lang="ts">
import { useDisplay } from "vuetify";

const { xlAndUp } = useDisplay();
</script>

<template>
  <section class="move-disposal">
    <v-container>
      <v-card flat>
        <v-card-title>
          <v-row no-gutters>
            <v-col
              class="text-center text-lg-left"
              :class="{ 'px-5': xlAndUp }"
              cols="12"
              lg="6"
              >Mise à disposition</v-col
            >
            <v-col
              cols="12"
              lg="6"
              class="d-none d-lg-flex justify-lg-end"
              :class="{ 'px-5': xlAndUp }"
              ><small
                >(Les tarifs sont valables sur les 2 premières couronnes)</small
              ></v-col
            >
          </v-row>
        </v-card-title>
        <v-card-text class="pt-5">
          <v-row>
            <v-col cols="12" lg="4">
              <v-img
                class="mx-auto"
                max-width="400"
                src="/images/pricing/disposal-1.webp"
                alt="Mise à disposition d'un chauffeur moto"
              />
              <div class="price mb-0">
                <v-row>
                  <v-col cols="12">
                    <span class="title">1 heure</span>
                  </v-col>
                </v-row>
                <v-row class="mt-10">
                  <v-col cols="6"
                    ><span class="subtitle">À partir de</span></v-col
                  >
                  <v-col class="race-price d-inline-flex justify-end" cols="6">
                    90,00€
                  </v-col>
                </v-row>
              </div>
            </v-col>
            <v-col cols="12" lg="4">
              <v-img
                class="mx-auto"
                max-width="400"
                src="/images/pricing/disposal-2.webp"
                alt="Mise à disposition d'un chauffeur moto"
              />
              <div class="price mb-0">
                <v-row>
                  <v-col cols="12">
                    <span class="title">Demi-journée 4h</span>
                  </v-col>
                </v-row>
                <v-row class="mt-10">
                  <v-col cols="6"
                    ><span class="subtitle">À partir de</span></v-col
                  >
                  <v-col class="race-price d-inline-flex justify-end" cols="6">
                    320,00€
                  </v-col>
                </v-row>
              </div>
            </v-col>
            <v-col cols="12" lg="4">
              <v-img
                class="mx-auto"
                max-width="400"
                src="/images/pricing/disposal-3.webp"
                alt="Mise à disposition d'un chauffeur moto"
              />
              <div class="price mb-0">
                <v-row>
                  <v-col cols="12">
                    <span class="title">Journée complète 8h</span>
                  </v-col>
                </v-row>
                <v-row class="mt-10">
                  <v-col cols="6"
                    ><span class="subtitle">À partir de</span></v-col
                  >
                  <v-col class="race-price d-inline-flex justify-end" cols="6">
                    580,00€
                  </v-col>
                </v-row>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.move-disposal {
  margin-bottom: 60px;

  small {
    font-size: 18px;
  }

  .v-card {
    margin-top: -80px;
    padding: 20px;

    .v-card-title {
      color: var(--brand-900, #571019);
      font-family: "Gilda Display", sans-serif;
      font-size: 30px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    .v-card-text .price {
      position: relative;
      z-index: 5;
      height: 150px;
      background: var(--beige-100, #f2eeef);
      padding: 20px;
      margin: -75px auto;
      max-width: 300px;

      img {
        margin: 0 auto;
      }
      .title {
        font-size: 20px;
      }

      .subtitle {
        color: var(--gray-800, #27272a);
        font-family: "Barlow", sans-serif;
        font-size: 20px;
        font-style: normal;
        font-weight: 300;
        line-height: 150%;
      }

      .race-price {
        color: var(--gray-800, #27272a);
        font-family: "Gilda Display", sans-serif;
        font-size: 25px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%;
      }
    }
  }
}
</style>
