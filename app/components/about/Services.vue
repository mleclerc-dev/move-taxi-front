<template>
  <section class="services">
    <v-container>
      <v-row class="my-5">
        <v-col cols="12" lg="6"
          ><div class="presentation">
            <p>
              Bienvenue chez MOVE, votre partenaire de confiance pour des
              déplacements rapides et professionnels en moto-taxi en
              Île-de-France.
            </p>
            <p>
              Chez MOVE, notre vision de la profession est guidée par
              l'innovation, la sécurité et l'efficacité, et nous sommes fiers de
              mettre en place des normes élevées pour redéfinir l'expérience du
              transport personnel.
            </p>

            <ul>
              <li>
                <img
                  src="/images/icons/check.svg"
                  alt=""
                />Rapidité, sureté & compétences
              </li>
              <li>
                <img src="/images/icons/check.svg" alt="" />Des
                chauffeurs polis et compétents
              </li>
              <li>
                <img src="/images/icons/check.svg" alt="" />Un
                voyage sûr et sécurisé
              </li>
              <li>
                <img src="/images/icons/check.svg" alt="" />Toute
                notre flotte est récente et entretenue
              </li>
              <li>
                <img src="/images/icons/check.svg" alt="" />Un
                budget maitrisé & 100% transparent
              </li>
            </ul>
          </div>
        </v-col>
        <v-col
          class="d-inline-flex d-lg-none justify-end justify-sm-center"
          cols="12"
          lg="6"
        >
          <img
            class="d-flex d-xs-none justify-sm-center"
            src="/images/about/banner-2.webp"
            alt="L'équipe Move Taxi Moto"
          />
          <img
            class="about-services d-flex d-sm-none"
            src="/images/about/services.webp"
            alt="Chauffeur Move Taxi Moto et son passager"
          />
        </v-col>
      </v-row>
      <v-row class="description">
        <v-col cols="12" lg="6"
          >Nous considérons chaque trajet comme une opportunité de vous offrir
          un service exceptionnel et de dépasser vos attentes. Que vous soyez un
          voyageur fréquent ou que vous utilisiez nos services
          occasionnellement, vous méritez un service de première classe à chaque
          fois que vous montez à bord de nos moto-taxis.</v-col
        >
        <v-col cols="12" lg="6">
          Notre équipe dévouée de chauffeurs professionnels et notre équipe de
          support client sont là pour vous garantir un voyage sans stress,
          confortable et sûr. Nous sommes là pour vous servir, pour répondre à
          vos besoins spécifiques, et pour rendre chaque trajet avec Move
          mémorable.
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
section.services {
  img {
    z-index: 8;
    position: relative;
  }

  .presentation {
    color: var(--black, #000);
    font-family: "Gilda Display", sans-serif;
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    padding: 0 0 20px 10px;

    ul {
      padding-top: 30px;
      li {
        padding: 8px;
        font-family: "Barlow", sans-serif;
        font-size: 18px;
        font-style: normal;
        font-weight: 300;
        line-height: 150%;

        img {
          border-radius: 26px;
          border: 1px solid var(--brand-900, #571019);
          margin-right: 10px;
        }
      }
    }
  }

  img.about-services {
    position: absolute;
    margin-top: 300px;
    left: 15px;
  }

  .description {
    color: #000;
    padding: 0px 10px 20px 10px;
    font-family: "Barlow", sans-serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 300;
    line-height: 150%;
  }

  @media (max-width: 600px) {
    .description {
      margin-top: 100px;
    }
  }

  .bg-beige-100 {
    background: var(--beige-100, #f2eeef);
  }
}
</style>
