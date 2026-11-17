<template>
  <section class="operation">
    <v-container>
      <v-row class="my-5">
        <v-col lg="7" sm="12"
          ><div class="presentation">
            C'est la solution idéale pour des tournées vers des sites
            franciliens, des rendez-vous professionnels dans tout Paris ou une
            journée de courses effrénées !
          </div>
          <v-img
            class="d-xs-flex mt-10 d-sm-none"
            src="/images/business/banner-2.webp"
            alt="Moto Move Taxi Moto en course dans Paris"
          ></v-img> </v-col
      ></v-row>
      <v-row>
        <v-col col="12">
          <h2>Comment fonctionne une mise à disposition ?</h2>
        </v-col>
      </v-row>
    </v-container>
    <div class="bg-beige-100 pt-5 pb-10">
      <v-container>
        <v-row>
          <v-col cols="12" lg="4">
            <h3>Vous avez besoin d'une moto pour une heure ou plus ?</h3>
            <div class="description">
              Peut-être devez-vous quitter une réunion rapidement sans connaître
              précisément l'heure de fin. Dans ce cas, optez pour la mise à
              disposition d'une moto qui vous attendra le temps nécessaire, vous
              assurant ainsi d'avoir votre taxi moto à disposition quand vous en
              avez besoin.
            </div>
          </v-col>
          <v-col cols="12" lg="4">
            <h3>Une mise à disposition plutôt que réserver un trajet ?</h3>
            <div class="description">
              C'est la solution idéale pour des tournées vers différents sites
              en Île-de-France, des rendez-vous professionnels à travers Paris
              ou une journée chargée de courses effrénées ! Votre taxi moto
              restera avec vous jusqu'à ce que vous décidiez de le libérer.
            </div>
          </v-col>
          <v-col cols="12" lg="4">
            <h3>Comment gagner 4 heures dans votre journée ?</h3>
            <div class="description">
              Votre temps est précieux et vous souhaitez optimiser votre
              journée. Nous mettons à votre disposition une moto avec chauffeur
              pour vous accompagner pendant une heure, une demi-journée ou plus
              lors de vos déplacements professionnels à Paris et en région
              parisienne. Vous pouvez ainsi vous déplacer librement dans la
              capitale, sans contraintes.
            </div>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </section>
</template>

<style lang="scss" scoped>
section.operation {
  .presentation {
    color: var(--black, #000);
    font-family: "Gilda Display", sans-serif;
    font-size: 24px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    padding: 0 0 20px 10px;
  }

  h2 {
    color: var(--black, #000);
    /* text-4xl/Medium */
    font-family: "Gilda Display", sans-serif;
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    padding: 0 0 20px 10px;
  }

  h3 {
    color: var(--black, #000);
    /* text-xl/Medium */
    font-family: "Gilda Display", sans-serif;
    font-size: 17px;
    padding: 20px 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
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

  .bg-beige-100 {
    background: var(--beige-100, #f2eeef);
  }
}
</style>
