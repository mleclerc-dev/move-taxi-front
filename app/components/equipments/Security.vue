<template>
  <section class="security">
    <v-container>
      <v-row>
        <v-col cols="12" lg="6">
          <h2>Des chauffeurs expérimentés</h2>
          <p class="subtitle">
            Assurer la sécurité de nos clients est notre priorité absolue. Pour
            atteindre cet objectif, nous avons mis en place une série de mesures
            rigoureuses.
          </p>
          <p class="pt-5">
            Nos chauffeurs sont des professionnels expérimentés ayant plus de 10
            ans de conduite à Paris et dans ces environs, ils sont experts dans
            le transport de passager. Chacun de nos clients est équipé d'un
            casque homologué, de gants de protection, d’une veste et d’un
            airbag.
          </p>
          <p class="pt-5">
            Nos motos sont soumises à des contrôles annuels strictes afin de
            garantir leur bon état de fonctionnement. Nous mettons en place des
            protocoles de sécurité stricts pour répondre aux situations
            d'urgences, assurant ainsi une tranquillité d'esprit totale à nos
            clients tout au long de leur trajet.  
          </p>
          <v-img
            class="d-xs-flex mt-10 d-sm-none"
            src="/images/equipments/security/banner2.webp"
            alt="Équipements de sécurité fournis aux passagers"
          ></v-img>
        </v-col>
        <v-col
          class="mt-15 d-inline-flex justify-center justify-lg-end"
          cols="12"
          lg="6"
        >
          <v-card
            class="support pa-5 bg-beige-100"
            flat
            height="240"
            width="560"
          >
            <v-card-title>
              Vous avez des questions sur nos services ?
            </v-card-title>
            <v-card-text class="mt-2">
              <div class="opening-hours">
                Du lundi au Samedi de 7h00 A 20H00
              </div>
              <div class="phone-number">(+33) 6 81 93 78 25</div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" lg="6">
          <h2 class="text-center text-lg-left mt-5">
            Nos équipements garantissent une protection optimale
          </h2>
          <v-img
            class="mt-5"
            src="/images/equipments/security/security.webp"
            alt="Casque, veste et protections fournis par Move Taxi Moto"
          />
          <p class="mt-5">
            En tant que motards expérimentés nous sommes conscients que la
            sécurité et le confort des équipements sont des critères essentiels.
            Nous avons choisis des équipements qui allient qualité, durabilité
            et performances pour nos clients.
          </p>
          <p class="mt-5">
            Move Taxi Moto à choisi de mettre à disposition de ses clients des
            équipements haut de gamme afin de garantir une expérience de moto
            taxi inégalée, alliant sécurité et confort pour des trajets plus
            rapide et en toute confiance.
          </p>
        </v-col>
        <v-col cols="12" lg="6">
          <v-card
            flat
            class="equipment pb-5 mx-auto float-lg-right"
            height="240"
            max-width="560"
          >
            <v-card-text class="pb-0">
              <img src="/images/icons/helmet.svg" alt="" />
            </v-card-text>
            <v-card-title class="pt-0">Nos casques</v-card-title>
            <v-card-text>
              Nos casques sont dotés des dernières avancées technologiques,
              protection maximale, ventilation optimale ainsi qu’un intercom
              intégré vous permettant d’interagir avec votre pilote.
            </v-card-text>
          </v-card>

          <v-card
            flat
            class="equipment pb-5 mx-auto float-lg-right"
            height="260"
            max-width="560"
          >
            <v-card-text class="pb-0">
              <img src="/images/icons/jacket.svg" alt="" />
            </v-card-text>
            <v-card-title class="pt-0">Vétêments</v-card-title>
            <v-card-text>
              Nos vêtements de protection sont conçus avec des matériaux haut de
              gamme qui assurent une résistance aux intempéries. Le confort est
              également une priorité à l’aide des doublures amovibles et des
              systèmes de ventilation ajustables.
            </v-card-text>
          </v-card>
          <v-card
            flat
            class="equipment pb-5 mx-auto float-lg-right"
            height="240"
            max-width="560"
          >
            <v-card-text class="pb-0">
              <img src="/images/icons/airbag.svg" alt="" />
            </v-card-text>
            <v-card-title class="pt-0">Gilet airbag</v-card-title>
            <v-card-text>
              Un gilet airbag vous sera également proposé, il est conçu pour
              protéger le haut du corps en cas d'accident, il détecte les chutes
              et déploie d’emblée un coussin d'air protecteur autour du torse,
              du cou et du dos.
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.security {
  padding: 50px 0;

  h2 {
    color: var(--gray-900, #18181b);
    font-family: "Gilda Display", sans-serif;
    font-size: 36px;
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

    &.subtitle {
      color: var(--gray-900, #18181b);
      font-family: "Gilda Display", sans-serif;
      font-size: 20px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }

  .v-card.support {
    &.bg-beige-100 {
      background: var(
        --beige-50,
        linear-gradient(
          0deg,
          rgba(242, 238, 239, 0.4) 0%,
          rgba(242, 238, 239, 0.4) 100%
        ),
        #fff
      );
    }

    .v-card-title {
      color: var(--brand-900, #571019);
      font-family: "Gilda Display", sans-serif;
      font-size: 30px;
      font-style: normal;
      white-space: inherit;
      font-weight: 400;
      line-height: 150%;
    }

    .v-card-text {
      .opening-hours {
        color: var(--brand-900, #571019);
        font-family: "Barlow", sans-serif;
        font-size: 14px;
        font-style: normal;
        font-weight: 300;
        line-height: 150%; /* 21px */
        letter-spacing: 2.8px;
        text-transform: uppercase;
      }

      .phone-number {
        color: var(--brand-900, #571019);
        font-family: "Barlow", sans-serif;
        font-size: 22px;
        font-style: normal;
        font-weight: 600;
        line-height: 150%; /* 33px */
        letter-spacing: 4.4px;
        text-transform: uppercase;
      }
    }
  }

  .v-card.equipment {
    border: 1px solid var(--gray-300, #d4d4d8);
    position: relative;
    margin-bottom: 20px;

    .v-card-title {
      color: var(--gray-900, #18181b);
      font-family: "Gilda Display", sans-serif;
      margin-top: 10px;
      font-size: 30px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    .v-card-text {
      color: var(--gray-700, #3f3f46);
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }
}
</style>
