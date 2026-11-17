<template>
  <section class="support">
    <v-container class="bg-gray-800">
      <v-row>
        <v-col cols="12" lg="7">
          <div class="call-us">
            <slot name="title"></slot>
          </div>
        </v-col>
        <v-col cols="12" lg="5">
          <div class="opening-hours">Du lundi au Samedi de 7h00 A 20h00</div>
          <div class="phone-number">(+33) 6 81 93 78 25</div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.support {
  .v-row {
    padding: 40px;

    .call-us {
      font-family: "Gilda Display", sans-serif;
      font-size: 26px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    .opening-hours {
      color: var(--white, #fff);
      font-family: "Barlow", sans-serif;
      font-size: 14px;
      font-style: normal;
      font-weight: 300;
      line-height: 150%; /* 21px */
      letter-spacing: 2.8px;
      text-transform: uppercase;
    }

    .phone-number {
      color: var(--white, #fff);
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
</style>
