<script setup lang="ts">
const route = useRoute();

useHead({
  htmlAttrs: {
    lang: "fr",
  },
  title: "Move taxi",
  link: [
    {
      rel: "icon",
      href: "/favicon.ico",
    },
    {
      rel: "canonical",
      href: "https://www.movetaxi.fr" + route.path,
    },
  ],
  meta: [
    {
      name: "description",
      content: "Service de taxi moto à Paris et sur toute l'île de France",
    },
  ],
});

const init = async () => {
  const { fetchQuestions } = useQuestion();
  const { fetchReviews } = useReview();
  const { fetchPrices } = usePrice();

  await Promise.all([fetchQuestions(), fetchReviews(), fetchPrices()]);
};

// Exécuté une seule fois côté serveur : l'état (useState) est transmis au client via le payload,
// ce qui évite un second appel API à l'hydratation et les réponses envoyées avant la fin des requêtes.
await callOnce("app-init", init);
</script>

<template>
  <NuxtLayout>
    <v-app>
      <NuxtPage />
    </v-app>
  </NuxtLayout>
</template>

<style lang="scss">
@import "~/assets/scss/main.scss";
</style>
