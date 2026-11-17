<script setup lang="ts">
type Props = {
  title: string;
};

defineProps<Props>();
</script>

<template>
  <section class="move-proposal">
    <v-container>
      <h2 class="title text-center text-lg-left">{{ title }}</h2>
      <v-row class="mt-5">
        <v-col cols="12" md="4">
          <v-hover v-slot="{ isHovering, props }">
            <v-card
              class="mx-auto"
              height="480"
              max-width="450"
              :elevation="isHovering ? 16 : 2"
              v-bind="props"
            >
              <v-img
                cover
                height="400"
                src="/images/home/airport.webp"
                alt="Move aéroport"
              >
                <v-overlay
                  :model-value="(isHovering as boolean)"
                  contained
                  scrim="#161616"
                  class="align-center justify-center"
                >
                </v-overlay>
              </v-img>
              <v-card-text class="card-proposal">
                <v-card-title>Move aéroport</v-card-title>
                <v-card-subtitle class="subtitle">
                  Besoin d'un transport sûr et fiable vers l'aéroport ?<br />
                  Nous proposons des tarifs compétitifs et des chauffeurs<br />
                  expérimentés disponibles 24/7.
                </v-card-subtitle>
              </v-card-text>
            </v-card>
          </v-hover>
        </v-col>
        <v-col cols="12" md="4">
          <v-hover v-slot="{ isHovering, props }">
            <v-card
              class="mx-auto"
              height="480"
              max-width="450"
              :elevation="isHovering ? 16 : 2"
              v-bind="props"
            >
              <v-img
                cover
                height="400"
                src="/images/home/train.webp"
                alt="Move gare"
              >
                <v-overlay
                  :model-value="(isHovering as boolean)"
                  contained
                  scrim="#161616"
                  class="align-center justify-center"
                >
                </v-overlay>
              </v-img>
              <v-card-text class="card-proposal">
                <v-card-title>Move gare</v-card-title>
                <v-card-subtitle class="subtitle">
                  Si vous avez besoin d'un transport sécurisé et <br />
                  ponctuel vers votre gare de départ notre service de moto
                  <br />
                  taxi est là pour vous.
                </v-card-subtitle>
              </v-card-text>
            </v-card>
          </v-hover>
        </v-col>
        <v-col cols="12" md="4">
          <v-hover v-slot="{ isHovering, props }">
            <v-card
              class="mx-auto"
              height="480"
              max-width="450"
              :elevation="isHovering ? 16 : 2"
              v-bind="props"
            >
              <v-img
                cover
                height="400"
                src="/images/home/disposal.webp"
                alt="Mise à disposition"
              >
                <v-overlay
                  :model-value="(isHovering as boolean)"
                  contained
                  scrim="#161616"
                  class="align-center justify-center"
                >
                </v-overlay>
              </v-img>
              <v-card-text class="card-proposal">
                <v-card-title>Mise à disposition</v-card-title>
                <v-card-subtitle class="subtitle">
                  Besoin d'un transport sûr et fiable vers l'aéroport ?<br />
                  Nous proposons des tarifs compétitifs et des chauffeurs<br />
                  expérimentés disponibles 24/7.
                </v-card-subtitle>
              </v-card-text>
            </v-card>
          </v-hover>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.move-proposal {
  margin-top: 20px;

  .title {
    text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.1);
    margin-left: 10px;
  }

  .v-card {
    .card-proposal {
      background: var(--beige-100, #f2eeef);
      text-align: center;
      position: absolute;
      width: 100%;
      bottom: 0px;
      color: var(--gray-800, #27272a);

      .v-card-title {
        text-align: center;
        font-family: "Gilda Display", sans-serif;
        font-size: 25px;
        font-style: normal;
        font-weight: 400;
      }

      .subtitle {
        opacity: 0;
        text-align: justify;
        max-height: 0;
        font-family: "Gilda Display", sans-serif;
        margin-bottom: 10px;
        position: relative;
        width: 100%;
        transition: all 0.3s ease;
      }
    }

    &:hover {
      cursor: pointer;

      .subtitle {
        transition: all 0.5s ease;
        opacity: 1;
        max-height: 60px;
      }
    }
  }
}
</style>
