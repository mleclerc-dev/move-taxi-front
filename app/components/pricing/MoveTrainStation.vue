<script setup lang="ts">
import { useDisplay } from "vuetify";

const { xlAndUp } = useDisplay();
const { prices } = usePrice();

const trainStationImgPaths: Array<string> = [
  "/images/pricing/train-station-1.webp",
  "/images/pricing/train-station-2.webp",
  "/images/pricing/train-station-3.webp",
];
</script>

<template>
  <section class="move-train-station">
    <v-container>
      <v-card flat>
        <v-card-title
          class="text-center text-lg-left"
          :class="{ 'mx-5': xlAndUp }"
          >Move Gare</v-card-title
        >
        <v-card-text class="pt-5">
          <v-row>
            <template
              v-for="(price, index) in prices?.train_station_prices || []"
            >
              <v-col cols="12" lg="4">
                <v-img
                  class="mx-auto"
                  max-width="400"
                  :src="trainStationImgPaths[index]"
                  :alt="`Forfait ${price.from_location} - ${price.to_location}`"
                />
                <div class="price mb-0">
                  <v-row>
                    <v-col cols="12">
                      <span class="title"
                        >{{ price.from_location }} -
                        {{ price.to_location }}</span
                      >
                    </v-col>
                  </v-row>
                  <v-row
                    :class="
                      price.from_location.length + price.to_location.length > 26
                        ? 'mt-2'
                        : 'mt-9'
                    "
                  >
                    <v-col cols="6"
                      ><span class="subtitle">À partir de</span></v-col
                    >
                    <v-col
                      class="race-price d-inline-flex justify-end"
                      cols="6"
                    >
                      {{ formatMoney(price.amount) }}
                    </v-col>
                  </v-row>
                </div>
              </v-col>
            </template>
          </v-row>
        </v-card-text>
      </v-card>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.move-train-station {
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
