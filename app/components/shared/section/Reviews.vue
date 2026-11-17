<script setup lang="ts">
const { reviews } = useReview();

const carouselProgress = ref<number>();

const progressBarValue = computed((): number => {
  if (Array.isArray(reviews.value.data) && carouselProgress.value) {
    return 100 * (carouselProgress.value / reviews.value.data.length);
  } else {
    return 0;
  }
});
</script>

<template>
  <template v-if="Array.isArray(reviews?.data) && reviews?.data?.length > 0">
    <section class="reviews">
      <v-container>
        <div class="review-container">
          <v-row>
            <v-col cols="12" lg="8">
              <h2>Ce que nos clients disent de nous</h2>
            </v-col>
            <v-col class="d-flex align-center justify-lg-end" cols="12" lg="4">
              <span class="text-white">
                {{ parseFloat(reviews.average_rating).toFixed(2) }}
              </span>
              <v-rating
                readonly
                class="ml-2"
                density="compact"
                color="white"
                half-increments
                :modelValue="reviews.average_rating"
              ></v-rating>
            </v-col>
          </v-row>
          <v-row>
            <v-card flat max-width="100%" height="200" color="transparent">
              <v-card-text>
                <v-carousel
                  v-model="carouselProgress"
                  height="200"
                  hide-delimiters
                  cycle
                  :show-arrows="false"
                >
                  <template v-for="(review, i) in reviews.data" :key="review">
                    <v-carousel-item :value="i + 1">
                      <v-row>
                        <v-col cols="12">
                          <h3>{{ review.name }}</h3>
                          <v-rating
                            readonly
                            density="compact"
                            color="white"
                            half-increments
                            :modelValue="review.rating"
                          ></v-rating>
                        </v-col>
                      </v-row>
                      <v-row>
                        <v-col cols="12">
                          <p class="comment">
                            {{ review.comment }}
                          </p>
                        </v-col>
                      </v-row>
                    </v-carousel-item>
                  </template>
                </v-carousel>
              </v-card-text>
            </v-card>
          </v-row>
          <v-row>
            <v-col class="d-inline-flex align-center" cols="12" lg="3" md="6">
              <v-row>
                <v-col cols="12" md="2">
                  <span class="current-slide"
                    >0{{ carouselProgress }}</span
                  ></v-col
                >
                <v-col class="d-inline-flex align-center">
                  <v-progress-linear
                    :model-value="progressBarValue"
                    color="white"
                  ></v-progress-linear
                ></v-col>
                <v-col class="d-inline-flex justify-md-end" cols="12" md="2">
                  <span class="total-slide"
                    >0{{ reviews?.data.length }}</span
                  ></v-col
                >
              </v-row>
            </v-col>
          </v-row>
        </div>
      </v-container>
    </section>
  </template>
</template>

<style lang="scss" scoped>
.reviews {
  background: linear-gradient(
      0deg,
      rgba(0, 0, 0, 0.8) 0%,
      rgba(0, 0, 0, 0.8) 100%
    ),
    url("/images/reviews/banner.webp");
  background-size: cover;
  min-height: 500px;
  background-position: 50% 50%;

  .review-container {
    padding: 80px;
  }

  h2 {
    color: var(--white, #fff);
    font-family: "Gilda Display", sans-serif;
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }

  .v-carousel-item {
    h3 {
      color: var(--white, #fff);
      font-family: "Gilda Display", sans-serif;
      font-size: 20px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
      margin-top: 20px;
    }

    .comment {
      color: var(--white, #fff);
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }

  .current-slide,
  .total-slide {
    color: var(--white, #fff);
    font-family: "Gilda Display", sans-serif;
    font-size: 18px;
    font-style: normal;

    font-weight: 400;
    line-height: 150%;
  }
}
</style>
