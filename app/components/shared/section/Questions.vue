<script setup lang="ts">
const { questions } = useQuestion();
</script>

<template>
  <template
    v-if="Array.isArray(questions?.data) && questions?.data?.length > 0"
  >
    <section class="faq">
      <v-container>
        <h2 class="text-center text-lg-left">Foire aux questions</h2>
        <v-expansion-panels variant="accordion" class="my-5">
          <v-expansion-panel v-for="question in questions.data">
            <template #title>
              <div v-html="question.question"></div>
            </template>
            <template #text>
              <div v-html="question.answer"></div>
            </template>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
    </section>
  </template>
</template>

<style lang="scss">
.faq {
  padding: 20px 0px;

  h2 {
    color: var(--gray-800, #27272a);
    /* text-6xl/Medium */
    font-family: "Gilda Display", sans-serif;
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }

  .v-expansion-panel,
  .v-expansion-panel-text__wrapper {
    color: var(--gray-800, #27272a);
    /* text-lg/Medium */
    font-family: "Barlow", sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }

  .v-expansion-panel__shadow {
    box-shadow: none;
  }

  .v-expansion-panel-title--active > .v-expansion-panel-title__overlay,
  .v-expansion-panel-title[aria-haspopup="menu"][aria-expanded="true"]
    > .v-expansion-panel-title__overlay {
    opacity: 0;
  }
}
</style>
